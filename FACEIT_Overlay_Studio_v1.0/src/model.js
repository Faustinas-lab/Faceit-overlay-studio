export const EVENTS = ['ACE','CLUTCH','MATCH WIN','LEVEL UP'];
export const DEFAULT_LAYOUT = {accent:'#ff773c',scale:1,x:4,y:5,eventX:50,eventY:46,showElo:true,showLevel:true,showKD:true,showRecord:true,showDelta:true};
export function sanitizeLayout(input={}) {
  const n=(v,d,min,max)=>typeof v==='number'&&Number.isFinite(v)?Math.min(max,Math.max(min,v)):d;
  const b=k=>typeof input[k]==='boolean'?input[k]:DEFAULT_LAYOUT[k];
  return {accent:/^#[0-9a-f]{6}$/i.test(input.accent||'')?input.accent:DEFAULT_LAYOUT.accent,scale:n(input.scale,1,.65,1.3),x:n(input.x,4,0,85),y:n(input.y,5,0,80),eventX:n(input.eventX,50,10,90),eventY:n(input.eventY,46,15,85),showElo:b('showElo'),showLevel:b('showLevel'),showKD:b('showKD'),showRecord:b('showRecord'),showDelta:b('showDelta')};
}
export function numeric(value) {if(value===null||value===undefined||value==='')return null;const n=Number(value);return Number.isFinite(n)?n:null;}
export function normalize(player,stats) {
  const game=player?.games?.cs2;
  if(!game)throw new Error('This profile does not have CS2 enabled on FACEIT.');
  const l=stats?.lifetime||{};
  return {nickname:String(player.nickname||'Player').slice(0,64),elo:numeric(game.faceit_elo),level:numeric(game.skill_level),kd:numeric(l['Average K/D Ratio']??l['K/D Ratio']),matches:numeric(l.Matches),wins:numeric(l.Wins)};
}
export function sessionStats(now,base){
  if(!now||!base)return {wins:0,losses:0,eloDelta:0};
  const known=[now.wins,base.wins,now.matches,base.matches].every(v=>v!==null);
  const matches=known?Math.max(0,now.matches-base.matches):null;
  const wins=known?Math.min(matches,Math.max(0,now.wins-base.wins)):null;
  return {wins,losses:known?matches-wins:null,eloDelta:now.elo!==null&&base.elo!==null?now.elo-base.elo:null};
}
export function demoProfile(){return {nickname:'Demo Player',elo:1842,level:9,kd:1.24,matches:250,wins:140};}
