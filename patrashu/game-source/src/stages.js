import stage030Original from '../assets/images/original/stage-030.webp?url';
import stage030Modified from '../assets/images/modified/stage-030-modified.webp?url';
import stage029Original from '../assets/images/original/stage-029.webp?url';
import stage029Modified from '../assets/images/modified/stage-029-modified.webp?url';
import stage028Original from '../assets/images/original/stage-028.webp?url';
import stage028Modified from '../assets/images/modified/stage-028-modified.webp?url';
import stage027Original from '../assets/images/original/stage-027.webp?url';
import stage027Modified from '../assets/images/modified/stage-027-modified.webp?url';
import stage026Original from '../assets/images/original/stage-026.webp?url';
import stage026Modified from '../assets/images/modified/stage-026-modified.webp?url';
import stage025Original from '../assets/images/original/stage-025.webp?url';
import stage025Modified from '../assets/images/modified/stage-025-modified.webp?url';
import stage024Original from '../assets/images/original/stage-024.webp?url';
import stage024Modified from '../assets/images/modified/stage-024-modified.webp?url';
import stage022Modified from '../assets/images/modified/stage-022-modified.webp?url';
import stage023Original from '../assets/images/original/stage-023.webp?url';
import stage023Modified from '../assets/images/modified/stage-023-modified.webp?url';
import stage022Original from '../assets/images/original/stage-022.webp?url';
import stage021Original from '../assets/images/original/stage-021.webp?url';
import stage021Modified from '../assets/images/modified/stage-021-modified.webp?url';
import stage020Original from '../assets/images/original/stage-020.webp?url';
import stage020Modified from '../assets/images/modified/stage-020-modified.webp?url';
import stage019Modified from '../assets/images/modified/stage-019-modified.webp?url';
import stage019Original from '../assets/images/original/stage-019.webp?url';
import stage018Modified from '../assets/images/modified/stage-018-modified.webp?url';
import stage018Original from '../assets/images/original/stage-018.webp?url';
import stage016Modified from '../assets/images/modified/stage-016-modified.webp?url';
import stage017Modified from '../assets/images/modified/stage-017-modified.webp?url';
import stage017Original from '../assets/images/original/stage-017.webp?url';
import stage016Original from '../assets/images/original/stage-016.webp?url';
import stage015Original from '../assets/images/original/stage-015.webp?url';
import stage015Modified from '../assets/images/modified/stage-015-modified.webp?url';
import stage014Modified from '../assets/images/modified/stage-014-modified.webp?url';
import stage014Original from '../assets/images/original/stage-014.webp?url';
import stage013Original from '../assets/images/original/stage-013.webp?url';
import stage013Modified from '../assets/images/modified/stage-013-modified.webp?url';
import stage012Original from '../assets/images/original/stage-012.webp?url';
import stage012Modified from '../assets/images/modified/stage-012-modified.webp?url';
import stage011Original from '../assets/images/original/stage-011.webp?url';
import stage011Modified from '../assets/images/modified/stage-011-modified.webp?url';
import stage001Original from '../assets/images/original/stage-001.webp?url';
import stage001Modified from '../assets/images/modified/stage-001-modified.webp?url';
import stage002Original from '../assets/images/original/stage-002.webp?url';
import stage002Modified from '../assets/images/modified/stage-002-modified.webp?url';
import stage003Original from '../assets/images/original/stage-003.webp?url';
import stage003Modified from '../assets/images/modified/stage-003-modified.webp?url';
import stage004Original from '../assets/images/original/stage-004.webp?url';
import stage004Modified from '../assets/images/modified/stage-004-modified.webp?url';
import stage005Original from '../assets/images/original/stage-005.webp?url';
import stage005Modified from '../assets/images/modified/stage-005-modified.webp?url';
import stage006Original from '../assets/images/original/stage-006.webp?url';
import stage006Modified from '../assets/images/modified/stage-006-modified.webp?url';
import stage007Original from '../assets/images/original/stage-007.webp?url';
import stage007Modified from '../assets/images/modified/stage-007-modified.webp?url';
import stage008Original from '../assets/images/original/stage-008.webp?url';
import stage008Modified from '../assets/images/modified/stage-008-modified.webp?url';
import stage009Original from '../assets/images/original/stage-009.webp?url';
import stage009Modified from '../assets/images/modified/stage-009-modified.webp?url';

import stage010Original from '../assets/images/original/stage-010.webp?url';
import stage010Modified from '../assets/images/modified/stage-010-modified.webp?url';

// Answer centers and ellipse radii use normalized image coordinates.
// Optional markerSize sets the displayed answer-marker width for large hit areas.
export const stages=[
 {
  id:'stage-001',
  original:stage001Original,
  modified:stage001Modified,
  answers:[
   {id:'added-cloud',x:.61,y:.22,rx:.06,ry:.035},
   {id:'sleeping-dog',x:.56,y:.315,rx:.075,ry:.05},
   {id:'sign-star',x:.10,y:.36,rx:.04,ry:.045},
   {id:'bag-color',x:.32,y:.68,rx:.055,ry:.04},
   {id:'drink-color',x:.91,y:.62,rx:.035,ry:.04}
  ]
 },
 {
  id:'stage-002',
  original:stage002Original,
  modified:stage002Modified,
  // Phone-friendly hit zones cover each changed prop, not only a few altered pixels.
  answers:[
   {id:'clock-ring-color',x:.157,y:.135,rx:.12,ry:.08,markerSize:.10},
   {id:'jam-fruit',x:.772,y:.16,rx:.07,ry:.055,markerSize:.10},
   {id:'added-pretzel',x:.785,y:.457,rx:.065,ry:.05,markerSize:.10},
   {id:'cup-band-color',x:.90,y:.704,rx:.067,ry:.05,markerSize:.10},
   {id:'cake-topping',x:.58,y:.84,rx:.05,ry:.045,markerSize:.09}
  ]
 },
 {
  id:'stage-003',
  original:stage003Original,
  modified:stage003Modified,
  answers:[
   {id:'added-cloud',x:.285,y:.028,rx:.047,ry:.022},
   {id:'awning-color',x:.71,y:.23,rx:.29,ry:.075,markerSize:.18},
   {id:'bicycle-frame-color',x:.18,y:.435,rx:.12,ry:.07,markerSize:.16},
   {id:'lion-mug-color',x:.40,y:.66,rx:.05,ry:.045},
   {id:'chalkboard-donut',x:.88,y:.56,rx:.06,ry:.05}
  ]
 },
 {
  id:'stage-004',
  original:stage004Original,
  modified:stage004Modified,
  answers:[
   {id:'window-sun',x:.308,y:.152,rx:.065,ry:.04},
   {id:'awning-color',x:.215,y:.06,rx:.21,ry:.048,markerSize:.18},
   {id:'stove-kettle',x:.875,y:.482,rx:.08,ry:.055},
   {id:'mixing-bowl-color',x:.518,y:.735,rx:.13,ry:.052},
   {id:'cookie-cupcakes',x:.803,y:.756,rx:.095,ry:.045}
  ]
 },
 {
  id:'stage-005',
  original:stage005Original,
  modified:stage005Modified,
  answers:[
   {id:'painting-flower-color',x:0.303,y:0.458,rx:0.04,ry:0.035,markerSize:0.09},
   {id:'center-vase-wave-color',x:0.507,y:0.441,rx:0.06,ry:0.03,markerSize:0.11},
   {id:'seaside-sun-color',x:0.79,y:0.386,rx:0.06,ry:0.045,markerSize:0.11},
   {id:'pedestal-vase-wave-color',x:0.802,y:0.577,rx:0.07,ry:0.05,markerSize:0.13},
   {id:'lion-scarf-color',x:0.413,y:0.752,rx:0.105,ry:0.045,markerSize:0.17}
  ]
 },
 {
  id:'stage-006',
  original:stage006Original,
  modified:stage006Modified,
  answers:[
   {id:'route-dot-color',x:.494,y:.222,rx:.04,ry:.032,markerSize:.09},
   {id:'clock-hands',x:.772,y:.205,rx:.075,ry:.075,markerSize:.13},
   {id:'left-seat-color',x:.19,y:.49,rx:.055,ry:.045,markerSize:.12},
   {id:'ticket-machine-icon',x:.855,y:.447,rx:.055,ry:.05,markerSize:.12},
   {id:'luggage-backpack',x:.80,y:.64,rx:.075,ry:.06,markerSize:.15}
  ]
 },
 {
  id:'stage-007',
  original:stage007Original,
  modified:stage007Modified,
  answers:[
  {id:'remove-small-seagull',x:.50,y:.082,rx:.065,ry:.04},
  {id:'lighthouse-stripe-color',x:.695,y:.145,rx:.06,ry:.05},
  {id:'boat-cabin-roof-color',x:.23,y:.198,rx:.16,ry:.04,markerSize:.25},
  {id:'lifebuoy-color',x:.89,y:.392,rx:.085,ry:.065,markerSize:.18},
  {id:'barrel-band-color',x:.095,y:.672,rx:.09,ry:.042,markerSize:.18}
  ]
 },
 {
  id:'stage-008',
  original:stage008Original,
  modified:stage008Modified,
  answers:[
   {id:'main-clock-hands',x:.495,y:.25,rx:.115,ry:.095,markerSize:.21},
   {id:'upper-bell-color',x:.85,y:.14,rx:.075,ry:.06,markerSize:.15},
   {id:'right-gear-color',x:.645,y:.52,rx:.065,ry:.055,markerSize:.14},
   {id:'removed-hanging-weight',x:.268,y:.37,rx:.045,ry:.04,markerSize:.12},
   {id:'workbench-wrench',x:.92,y:.78,rx:.075,ry:.035,markerSize:.14}
  ]
 },
 {
  id:'stage-009',
  original:stage009Original,
  modified:stage009Modified,
  answers:[
   {id:'upper-left-hanging-pot-color',x:.229,y:.118,rx:.060,ry:.025,markerSize:.13},
   {id:'upper-right-flowers-color',x:.758,y:.088,rx:.070,ry:.032,markerSize:.16},
   {id:'removed-purple-orchid',x:.436,y:.403,rx:.085,ry:.048,markerSize:.18},
   {id:'removed-seedling-tray',x:.900,y:.516,rx:.085,ry:.038,markerSize:.17},
   {id:'garden-hose-color',x:.880,y:.885,rx:.120,ry:.075,markerSize:.21}
  ]
 }
,{id:'stage-010',original:stage010Original,modified:stage010Modified,answers:[{"id":"mailbox-color","x":0.085,"y":0.424,"rx":0.075,"ry":0.065},{"id":"scale-needle","x":0.723,"y":0.574,"rx":0.058,"ry":0.04},{"id":"stamp-color","x":0.85,"y":0.59,"rx":0.047,"ry":0.04},{"id":"removed-purple-parcel","x":0.241,"y":0.38,"rx":0.065,"ry":0.035},{"id":"trolley-parcel-color","x":0.83,"y":0.822,"rx":0.125,"ry":0.06}]},
 {id:'stage-011',original:stage011Original,modified:stage011Modified,answers:[{"id":"guitar-color","x":0.539,"y":0.229,"rx":0.065,"ry":0.061},{"id":"metronome-color","x":0.629,"y":0.323,"rx":0.047,"ry":0.047},{"id":"removed-tuning-fork","x":0.473,"y":0.475,"rx":0.035,"ry":0.054},{"id":"piano-stool-color","x":0.873,"y":0.653,"rx":0.08,"ry":0.026},{"id":"drum-shell-color","x":0.851,"y":0.908,"rx":0.11,"ry":0.052}]},
 {id:'stage-012',original:stage012Original,modified:stage012Modified,answers:[{"id":"upper-left-crystals-color","x":0.115,"y":0.087,"rx":0.115,"ry":0.08},{"id":"hardhat-color","x":0.206,"y":0.322,"rx":0.105,"ry":0.045},{"id":"mine-cart-color","x":0.628,"y":0.731,"rx":0.125,"ry":0.045},{"id":"removed-rope","x":0.491,"y":0.926,"rx":0.17,"ry":0.058},{"id":"bucket-color","x":0.777,"y":0.9,"rx":0.095,"ry":0.062}]},
 {id:'stage-013',original:stage013Original,modified:stage013Modified,answers:[{"id":"removed-socks","x":0.371,"y":0.113,"rx":0.087,"ry":0.064},{"id":"detergent-to-soap","x":0.541,"y":0.234,"rx":0.068,"ry":0.052},{"id":"clock-to-calendar","x":0.895,"y":0.13,"rx":0.092,"ry":0.071},{"id":"removed-empty-basket","x":0.186,"y":0.917,"rx":0.145,"ry":0.078},{"id":"round-stool-to-step","x":0.463,"y":0.93,"rx":0.108,"ry":0.067}]},
 {id:'stage-014',original:stage014Original,modified:stage014Modified,answers:[{"id":"crescent-to-star","x":0.2,"y":0.313,"rx":0.055,"ry":0.04},{"id":"globe-to-radio","x":0.585,"y":0.304,"rx":0.08,"ry":0.062},{"id":"removed-upper-right-plant","x":0.912,"y":0.084,"rx":0.08,"ry":0.05},{"id":"removed-counter-bell","x":0.49,"y":0.558,"rx":0.065,"ry":0.041},{"id":"reading-lamp-shade-color","x":0.462,"y":0.72,"rx":0.102,"ry":0.04}]},
 {id:'stage-015',original:stage015Original,modified:stage015Modified,answers:[{"id":"removed-roof-ladder","x":0.194,"y":0.292,"rx":0.172,"ry":0.044},{"id":"helmet-to-boots","x":0.893,"y":0.246,"rx":0.079,"ry":0.045},{"id":"shelf-flashlight-to-radio","x":0.742,"y":0.5,"rx":0.078,"ry":0.043},{"id":"removed-traffic-cone","x":0.888,"y":0.925,"rx":0.097,"ry":0.071},{"id":"bucket-color","x":0.705,"y":0.938,"rx":0.089,"ry":0.06}]},
 {id:'stage-016',original:stage016Original,modified:stage016Modified,answers:[{"id":"removed-hanging-moon","x":0.587,"y":0.17,"rx":0.057,"ry":0.052},{"id":"feather-hat-to-top-hat","x":0.164,"y":0.29,"rx":0.076,"ry":0.041},{"id":"puppet-awning-color","x":0.551,"y":0.315,"rx":0.151,"ry":0.019},{"id":"crown-to-mask","x":0.354,"y":0.884,"rx":0.083,"ry":0.041},{"id":"removed-tambourine","x":0.512,"y":0.953,"rx":0.112,"ry":0.045}]},
 {id:'stage-017',original:stage017Original,modified:stage017Modified,answers:[{"id":"removed-launch-flag","x":0.85,"y":0.291,"rx":0.074,"ry":0.05},{"id":"compass-to-camera","x":0.862,"y":0.448,"rx":0.057,"ry":0.045},{"id":"binoculars-to-flashlight","x":0.609,"y":0.787,"rx":0.075,"ry":0.046},{"id":"removed-step-stool","x":0.365,"y":0.922,"rx":0.12,"ry":0.063},{"id":"satchel-color","x":0.808,"y":0.937,"rx":0.103,"ry":0.06}]},
 {id:'stage-018',original:stage018Original,modified:stage018Modified,answers:[{"id":"removed-wall-clock","x":0.5,"y":0.158,"rx":0.068,"ry":0.048},{"id":"rescue-board-to-mat","x":0.301,"y":0.373,"rx":0.062,"ry":0.069},{"id":"removed-swim-fins","x":0.695,"y":0.388,"rx":0.073,"ry":0.033},{"id":"swim-cap-color","x":0.677,"y":0.632,"rx":0.084,"ry":0.035},{"id":"sports-bag-to-ball","x":0.112,"y":0.882,"rx":0.108,"ry":0.06}]},
 {id:'stage-019',original:stage019Original,modified:stage019Modified,answers:[{"id":"bottle-label-shape","x":0.178,"y":0.147,"rx":0.035,"ry":0.026},{"id":"pressure-gauge-needle","x":0.099,"y":0.349,"rx":0.058,"ry":0.043},{"id":"jar-lid-shape","x":0.898,"y":0.209,"rx":0.058,"ry":0.027},{"id":"hot-water-bottle-ribs","x":0.359,"y":0.814,"rx":0.052,"ry":0.045},{"id":"bowl-shape","x":0.853,"y":0.891,"rx":0.074,"ry":0.038}]},
 {id:'stage-020',original:stage020Original,modified:stage020Modified,answers:[{"id":"yellow-cone-stripe-direction","x":0.232,"y":0.135,"rx":0.027,"ry":0.034},{"id":"flower-petal-count","x":0.746,"y":0.136,"rx":0.041,"ry":0.032},{"id":"hanging-cloth-stripe-direction","x":0.787,"y":0.264,"rx":0.047,"ry":0.054},{"id":"knitting-needle-end-shape","x":0.29,"y":0.793,"rx":0.029,"ry":0.027},{"id":"pincushion-shape","x":0.67,"y":0.826,"rx":0.053,"ry":0.022}]},
 {id:'stage-021',original:stage021Original,modified:stage021Modified,answers:[{"id":"clock-hour-hand","x":0.083,"y":0.15,"rx":0.073,"ry":0.055},{"id":"acoustic-panel-groove-direction","x":0.432,"y":0.151,"rx":0.064,"ry":0.039},{"id":"third-fader-position","x":0.44,"y":0.535,"rx":0.034,"ry":0.04},{"id":"right-tape-reel-spokes","x":0.905,"y":0.622,"rx":0.07,"ry":0.047},{"id":"coral-record-sleeve-symbol","x":0.807,"y":0.904,"rx":0.04,"ry":0.027}]},
 {id:'stage-022',original:stage022Original,modified:stage022Modified,answers:[{"id":"middle-honey-label-shape","x":0.177,"y":0.207,"rx":0.035,"ry":0.026},{"id":"purple-hive-slat-direction","x":0.818,"y":0.304,"rx":0.045,"ry":0.029},{"id":"extractor-crank-grip-color","x":0.206,"y":0.326,"rx":0.04,"ry":0.023},{"id":"honey-jar-lid-shape","x":0.744,"y":0.644,"rx":0.057,"ry":0.029},{"id":"toolbox-latch-shape","x":0.477,"y":0.906,"rx":0.087,"ry":0.025}]},
 {id:'stage-023',original:stage023Original,modified:stage023Modified,answers:[{"id":"shoe-sign-direction","x":0.114,"y":0.084,"rx":0.077,"ry":0.035},{"id":"yellow-ball-band-shape","x":0.247,"y":0.405,"rx":0.055,"ry":0.025},{"id":"center-spare-pin-band-color","x":0.868,"y":0.166,"rx":0.028,"ry":0.023},{"id":"towel-stripe-direction","x":0.774,"y":0.742,"rx":0.06,"ry":0.037},{"id":"sports-bag-patch-shape","x":0.831,"y":0.882,"rx":0.046,"ry":0.031}]},
 {id:'stage-024',original:stage024Original,modified:stage024Modified,answers:[{"id":"hanging-saw-direction","x":0.298,"y":0.26,"rx":0.14,"ry":0.045},{"id":"paint-can-label-shape","x":0.899,"y":0.181,"rx":0.05,"ry":0.035},{"id":"birdhouse-entrance-shape","x":0.535,"y":0.614,"rx":0.039,"ry":0.026},{"id":"vise-groove-direction","x":0.82,"y":0.74,"rx":0.056,"ry":0.029},{"id":"toolbox-latch-shape","x":0.209,"y":0.923,"rx":0.048,"ry":0.028}]},
 {id:'stage-025',original:stage025Original,modified:stage025Modified,answers:[{"id":"removed-hairdryer-sign","x":0.15,"y":0.18,"rx":0.14,"ry":0.12},{"id":"shampoo-to-folded-towels","x":0.825,"y":0.15,"rx":0.065,"ry":0.067},{"id":"trolley-comb-to-scissors","x":0.937,"y":0.419,"rx":0.06,"ry":0.05},{"id":"removed-towel-basket","x":0.171,"y":0.896,"rx":0.16,"ry":0.087},{"id":"tool-case-to-stool","x":0.839,"y":0.89,"rx":0.139,"ry":0.091}]},
 {id:'stage-026',original:stage026Original,modified:stage026Modified,answers:[{"id":"windsock-color","x":0.299,"y":0.184,"rx":0.15,"ry":0.056},{"id":"flashlight-to-binoculars","x":0.723,"y":0.209,"rx":0.085,"ry":0.035},{"id":"notebook-to-camera","x":0.431,"y":0.741,"rx":0.084,"ry":0.037},{"id":"removed-backpack","x":0.133,"y":0.875,"rx":0.129,"ry":0.094},{"id":"stool-cushion-color","x":0.819,"y":0.88,"rx":0.116,"ry":0.036}]},
 {id:'stage-027',original:stage027Original,modified:stage027Modified,answers:[{"id":"pendant-shade-color","x":0.186,"y":0.151,"rx":0.115,"ry":0.059},{"id":"alarm-clock-to-radio","x":0.827,"y":0.15,"rx":0.089,"ry":0.06},{"id":"plant-to-photo-albums","x":0.79,"y":0.607,"rx":0.087,"ry":0.075,"regions":[{"x":0.066,"y":0.758,"rx":0.066,"ry":0.07}]},{"id":"removed-closed-umbrella","x":0.181,"y":0.881,"rx":0.067,"ry":0.108},{"id":"camera-bag-color","x":0.77,"y":0.897,"rx":0.197,"ry":0.092}]},
 {id:'stage-028',original:stage028Original,modified:stage028Modified,answers:[{"id":"insulated-bottle-color","x":0.818,"y":0.31,"rx":0.039,"ry":0.035},{"id":"mittens-to-earmuffs","x":0.062,"y":0.877,"rx":0.058,"ry":0.037},{"id":"removed-skate-guard","x":0.101,"y":0.486,"rx":0.065,"ry":0.028},{"id":"scarf-fastener-color","x":0.43,"y":0.661,"rx":0.025,"ry":0.02},{"id":"duffel-strap-side","x":0.439,"y":0.933,"rx":0.13,"ry":0.045}]},
 {id:'stage-029',original:stage029Original,modified:stage029Modified,answers:[{"id":"insulated-bottle-color","x":0.082,"y":0.325,"rx":0.042,"ry":0.038},{"id":"chalk-bag-color","x":0.913,"y":0.193,"rx":0.061,"ry":0.036},{"id":"brush-to-climbing-tape","x":0.529,"y":0.699,"rx":0.083,"ry":0.033},{"id":"removed-rolled-towel","x":0.115,"y":0.955,"rx":0.086,"ry":0.035},{"id":"duffel-carabiner-side","x":0.821,"y":0.832,"rx":0.139,"ry":0.035}]},
 {id:'stage-030',original:stage030Original,modified:stage030Modified,answers:[{"id":"insulated-bottle-color","x":0.055,"y":0.483,"rx":0.032,"ry":0.037},{"id":"binocular-case-color","x":0.576,"y":0.468,"rx":0.047,"ry":0.023},{"id":"notebook-to-camera","x":0.87,"y":0.45,"rx":0.052,"ry":0.027},{"id":"removed-folded-umbrella","x":0.166,"y":0.916,"rx":0.105,"ry":0.042},{"id":"backpack-carabiner-side","x":0.774,"y":0.893,"rx":0.103,"ry":0.032}]}
];
export function validateStage(stage){
 if(!stage.id||!stage.original||!stage.modified||stage.answers?.length!==5)throw new Error('A stage needs two images and five answers.');
 if(new Set(stage.answers.map(a=>a.id)).size!==5)throw new Error('Answer IDs must be unique.');
 for(const answer of stage.answers){for(const a of [answer,...(answer.regions||[])]){
  if(!answer.id||![a.x,a.y,a.rx,a.ry].every(Number.isFinite)||a.rx<=0||a.ry<=0||a.x-a.rx<0||a.x+a.rx>1||a.y-a.ry<0||a.y+a.ry>1)throw new Error('Invalid answer bounds.');
  if(a.markerSize!==undefined&&(!Number.isFinite(a.markerSize)||a.markerSize<=0||a.markerSize>1))throw new Error('Invalid marker size.');
 }}
 return stage;
}
export function findAnswer(answers,x,y){for(const a of answers){for(const r of [a,...(a.regions||[])]){if(((x-r.x)/r.rx)**2+((y-r.y)/r.ry)**2<=1)return {...a,...r,id:a.id};}}}



// Approved originals waiting for a reviewed counterpart and five answer regions.
export const pendingStages=[];

