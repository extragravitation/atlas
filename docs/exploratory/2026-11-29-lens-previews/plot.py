import json, numpy as np, matplotlib
matplotlib.use('Agg'); import matplotlib.pyplot as plt
from matplotlib.collections import LineCollection
from scipy.stats import spearmanr
E=json.load(open('/tmp/lens/envelope.json'))
BG='#07090D'; PANEL='#0B1017'; FG='#E6EDF3'; MUTED='#9AA6B2'; LINE='#1F2A36'
plt.rcParams.update({'figure.facecolor':BG,'axes.facecolor':PANEL,'axes.edgecolor':LINE,'axes.labelcolor':FG,'xtick.color':MUTED,'ytick.color':MUTED,'text.color':FG,'font.size':10.5,'axes.grid':True,'grid.color':LINE,'grid.linewidth':0.6})
DS=[('aeg-d-sparc/v3','SPARC rotation curves','#5CC8FF','disc and bulge stellar mass-to-light'),('aeg-d-dwarfs/v3','Dwarf galaxies','#F5D90A','stellar mass-to-light'),('aeg-d-gc-baumgardt/v3','Globular clusters','#9BE564','stellar mass-to-light'),('aeg-d-strong-lensing/v3','Strong lenses','#2DD4BF','stellar IMF; gas inside R_E'),('aeg-d-xcop/v3','X-COP clusters','#FFB454','hydrostatic bias b')]
def runmed(x,y,edges,nmin):
    c=[];m=[]
    for a,b in zip(edges[:-1],edges[1:]):
        s=(x>=a)&(x<b)
        if s.sum()>=nmin: c.append((a+b)/2); m.append(np.median(y[s]))
    return np.array(c),np.array(m)
allx=[];ally=[]
for k in E:
    for r in E[k]['rows']: allx.append(np.log10(r['gb'])); ally.append(np.log10(r['go']/r['gb']))
fig,axs=plt.subplots(2,3,figsize=(15,9),sharex=True,sharey=True); summ=[]
for a,(k,lab,col,what) in zip(axs.flat,DS):
    rows0=E[k]['rows']; rows=[r for r in rows0 if min(r['amin'])>0 and min(r['amax'])>0]; dropped=len(rows0)-len(rows)
    a.scatter(allx,ally,s=2,c='#1E2833',linewidths=0)
    segs=[[(np.log10(r['amin'][0]),np.log10(r['amin'][1]/r['amin'][0])),(np.log10(r['amax'][0]),np.log10(r['amax'][1]/r['amax'][0]))] for r in rows]
    a.add_collection(LineCollection(segs,colors=col,linewidths=0.6,alpha=0.18))
    nmin=8 if len(rows)>200 else 4; step=0.25 if len(rows)>200 else 0.4
    res={}
    for tag,f,ls in [('default',lambda r:(r['gb'],r['go']),'-'),('min',lambda r:tuple(r['amin']),'--'),('max',lambda r:tuple(r['amax']),':')]:
        gb=np.array([f(r)[0] for r in rows]); go=np.array([f(r)[1] for r in rows]); x=np.log10(gb); y=np.log10(go/gb)
        edges=np.arange(np.floor(x.min()*4)/4, x.max()+step, step)
        c,m=runmed(x,y,edges,nmin); res[tag]=(c,m)
        a.plot(c,m,ls,color=FG if tag=='default' else col,lw=2 if tag=='default' else 1.8,label={'default':'running median, sources’ defaults','min':'all assumptions at registered minimum','max':'all assumptions at registered maximum'}[tag])
    span=np.median([abs(np.log10(r['amax'][1]/r['amax'][0])-np.log10(r['amin'][1]/r['amin'][0])) for r in rows])
    gx=np.linspace(max(res['min'][0].min(),res['max'][0].min()),min(res['min'][0].max(),res['max'][0].max()),40)
    shift=np.median(np.abs(np.interp(gx,*res['max'])-np.interp(gx,*res['min']))) if len(gx) else np.nan
    a.axhline(0,color=MUTED,lw=0.8,ls='--')
    a.set_title(f'{lab}  ·  {what}',fontsize=10.5,color=FG,loc='left')
    a.text(0.03,0.04,f'each point moves {span:.2f} dex\nthe trend at fixed g_bar moves {shift:.2f} dex' + (f'\n{dropped} points left out: g_bar ≤ 0 at a range end' if dropped else ''),transform=a.transAxes,fontsize=9.5,color=FG,va='bottom',bbox=dict(facecolor=BG,edgecolor=LINE,boxstyle='round,pad=0.4'))
    summ.append((lab,span,shift))
ax=axs.flat[5]; ax.axis('off')
h,l=axs.flat[0].get_legend_handles_labels(); ax.legend(h,l,loc='upper left',frameon=False,fontsize=9.5)
ax.text(0.0,0.55,'Lines: each measurement from its value with every\nassumption at its registered minimum to its value with\nevery assumption at its maximum.\n\nThe ranges are the sources’ published ranges (the\nassumption registry), not statistical intervals.\nKiDS has no adjustable assumptions and is not shown.\nDistance and inclination are measurement uncertainties,\nnot assumptions, and are not included.',transform=ax.transAxes,fontsize=9.3,color=MUTED,va='top')
for a in axs[1]: a.set_xlabel('log g_bar (m s⁻²)')
for a in axs[:,0]: a.set_ylabel('log g_obs / g_bar')
axs[0][2].tick_params(labelbottom=True); axs[0][2].set_xlabel('log g_bar (m s⁻²)')
fig.suptitle('Assumption envelope: how far the published assumptions can move each dataset, point by point and as a trend',x=0.01,ha='left',fontsize=12.5,color=FG)
fig.text(0.01,0.008,'Exploratory preview, not part of the Atlas · v3 packages · running median in bins of 0.25 dex (0.4 dex for samples under 200 points), bins with at least 8 (4) points',fontsize=8.5,color=MUTED)
fig.tight_layout(rect=(0,0.02,1,0.96)); fig.savefig('/tmp/lens/6_envelope.png',dpi=150)
print([(l,round(s,2),round(t,2)) for l,s,t in summ])

# systematics
d=json.load(open('/home/claude/atlas/site/dist/data/aeg-d-sparc-v3.json')); sysd={s['system_id']:s for s in d['systems']}
rows=E['aeg-d-sparc/v3']['rows']; lx=np.log10([r['gb'] for r in rows]); ly=np.log10([r['go']/r['gb'] for r in rows])
W=0.1; res=np.array([ly[i]-np.median(ly[np.abs(lx-lx[i])<=W]) for i in range(len(rows))])
by={}
for r,v in zip(rows,res): by.setdefault(r['sid'],[]).append(v)
gal={k:np.median(v) for k,v in by.items()}
rng=np.random.default_rng(1)
def bootci(f,*arrs,n=2000):
    N=len(arrs[0]); out=[]
    for _ in range(n):
        i=rng.integers(0,N,N); out.append(f(*[a[i] for a in arrs]))
    return np.percentile(out,[2.5,97.5])
props=[('Inclination (degrees)',lambda s:s['inclination_deg'],'num',None),
 ('Effective surface brightness (log L☉ pc⁻²)',lambda s:np.log10(s['properties']['sb_eff_solLum_per_pc2']) if s['properties'].get('sb_eff_solLum_per_pc2') else np.nan,'num',None),
 ('Distance method',lambda s:{'T':'Tip of RGB','H':'Hubble flow','U':'Ursa Major','C':'Cepheids','S':'Supernova'}[s['distance_method'][0]],'cat',None),
 ('Source quality flag Q (1 high, 3 low)',lambda s:str(s['properties'].get('quality_flag_Q')),'cat',None)]
fig,axs=plt.subplots(2,2,figsize=(13.5,9.2))
for a,(lab,f,kind,_) in zip(axs.flat,props):
    keys=[k for k in gal if k in sysd]; x=[f(sysd[k]) for k in keys]; y=np.array([gal[k] for k in keys])
    if kind=='num':
        x=np.array(x,float); ok=np.isfinite(x); x,y=x[ok],y[ok]
        a.scatter(x,y,s=13,c='#5CC8FF',alpha=0.65,linewidths=0)
        edges=np.quantile(x,np.linspace(0,1,6))
        for i in range(5):
            m=(x>=edges[i])&(x<=edges[i+1]); c=np.median(x[m]); md=np.median(y[m]); lo,hi=bootci(np.median,y[m])
            a.errorbar(c,md,yerr=[[md-lo],[hi-md]],fmt='o',color=FG,ms=6,capsize=3,zorder=4)
        rho=spearmanr(x,y).correlation; lo,hi=bootci(lambda p,q:spearmanr(p,q).correlation,x,y,n=1000)
        a.text(0.02,0.04,f'rank correlation ρ = {rho:+.2f}  (95%: {lo:+.2f} to {hi:+.2f})\n{len(x)} galaxies',transform=a.transAxes,fontsize=9.5,color=FG,bbox=dict(facecolor=BG,edgecolor=LINE,boxstyle='round,pad=0.4'))
    else:
        cats=sorted(set(x),key=lambda c:-x.count(c)); x=np.array(x)
        for i,cn in enumerate(cats):
            yy=y[x==cn]; a.scatter(i+rng.uniform(-0.18,0.18,len(yy)),yy,s=13,c='#5CC8FF',alpha=0.65,linewidths=0)
            md=np.median(yy)
            if len(yy)>=5: lo,hi=bootci(np.median,yy); a.errorbar(i,md,yerr=[[md-lo],[hi-md]],fmt='o',color=FG,ms=6,capsize=3,zorder=4)
            else: a.plot(i,md,'o',color=FG,mfc='none',ms=6,zorder=4)
        a.set_xticks(range(len(cats))); a.set_xticklabels([f'{c}\n{(x==c).sum()} galaxies' for c in cats],fontsize=8.8)
        ref=cats[0]; big=max(cats[1:],key=lambda c:abs(np.median(y[x==c])-np.median(y[x==ref])) if (x==c).sum()>=5 else -1)
        yb=y[x==big]; yr=y[x==ref]; diff=np.median(yb)-np.median(yr)
        bs=[np.median(rng.choice(yb,len(yb)))-np.median(rng.choice(yr,len(yr))) for _ in range(2000)]; lo,hi=np.percentile(bs,[2.5,97.5])
        a.text(0.98,0.04,f'largest group difference: {big} − {ref}\n{diff:+.2f} dex  (95%: {lo:+.2f} to {hi:+.2f})',transform=a.transAxes,ha='right',fontsize=9.5,color=FG,bbox=dict(facecolor=BG,edgecolor=LINE,boxstyle='round,pad=0.4'))
    a.axhline(0,color=MUTED,lw=0.8,ls='--'); a.set_xlabel(lab); a.set_ylabel('offset from SPARC trend (dex)'); a.set_ylim(-0.95,0.5)
fig.suptitle('Systematics lens (SPARC): does a galaxy’s offset from the trend depend on how it was measured?\nOne value per galaxy: the median offset of its points from the SPARC running median of log g_obs/g_bar at the same g_bar (window ±0.1 dex).\nWhite: median per bin with bootstrap 95% interval (open circle: fewer than 5 galaxies). Bins: quintiles.',x=0.01,ha='left',fontsize=11,color=FG)
fig.text(0.01,0.008,'Exploratory preview, not part of the Atlas, not a test: four properties looked at together, so one interval excluding zero by chance is expected about 1 time in 5 · all choices to be fixed by decision before building',fontsize=8.5,color=MUTED)
fig.tight_layout(rect=(0,0.02,1,0.9)); fig.savefig('/tmp/lens/7_systematics.png',dpi=150)
