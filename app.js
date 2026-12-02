const ARTIFACTS = [
 {
  id:'coin',
  name:{en:'Ancient Coin',fr:'Pièce antique'},
  desc:{
   en:'A small token from a forgotten age.',
   fr:'Un petit vestige d’une époque oubliée.'
  },
  rarity:'COMMON',
  symbol:'◉',
  xp:0,
  origin:{
   en:'The ruins of the First Kingdom',
   fr:'Les ruines du Premier Royaume'
  },
  lore:{
   en:'Once used by merchants of a civilization erased from history. Its markings remain undeciphered.',
   fr:'Autrefois utilisée par les marchands d’une civilisation effacée de l’histoire. Ses inscriptions restent indéchiffrées.'
  },
  collection:'forgotten_relics',
  image:null,
  equipment:{
   slot:'accessory',
   stats:{},
   enabled:false
  }
 },
 {
  id:'shard',
  name:{en:'Dusk Shard',fr:'Éclat du crépuscule'},
  desc:{
   en:'A fragment that catches the last light.',
   fr:'Un fragment qui capte la dernière lumière.'
  },
  rarity:'UNCOMMON',
  symbol:'✦',
  xp:50,
  origin:{
   en:'The Valley of Dusk',
   fr:'La Vallée du Crépuscule'
  },
  lore:{
   en:'A fragment of a mysterious stone that glows only when the sun disappears.',
   fr:'Un fragment d’une pierre mystérieuse qui ne brille qu’à la disparition du soleil.'
  },
  collection:'forgotten_relics',
  image:null,
  equipment:{
   slot:'artifact',
   stats:{},
   enabled:false
  }
 },
 {
  id:'seal',
  name:{en:'Royal Seal',fr:'Sceau royal'},
  desc:{
   en:'The mark of an unnamed dynasty.',
   fr:'La marque d’une dynastie oubliée.'
  },
  rarity:'UNCOMMON',
  symbol:'❖',
  xp:100,
  origin:{
   en:'The Royal Necropolis',
   fr:'La Nécropole royale'
  },
  lore:{
   en:'The emblem of a dynasty whose rulers were deliberately removed from every royal record.',
   fr:'L’emblème d’une dynastie dont les souverains ont été volontairement effacés des archives royales.'
  },
  collection:'royal_legacy',
  image:null,
  equipment:{
   slot:'accessory',
   stats:{},
   enabled:false
  }
 },
 {
  id:'key',
  name:{en:'Silent Key',fr:'Clé silencieuse'},
  desc:{
   en:'It opens a door no map remembers.',
   fr:'Elle ouvre une porte qu’aucune carte ne connaît.'
  },
  rarity:'RARE',
  symbol:'⚿',
  xp:150,
  origin:{
   en:'The Buried Sanctuary',
   fr:'Le Sanctuaire enseveli'
  },
  lore:{
   en:'Forged for a hidden chamber beneath the desert. No one remembers who ordered its creation.',
   fr:'Forgée pour une chambre secrète sous le désert. Personne ne se souvient de celui qui en ordonna la création.'
  },
  collection:'forgotten_relics',
  image:null,
  equipment:{
   slot:'accessory',
   stats:{},
   enabled:false
  }
 },
 {
  id:'lens',
  name:{en:'Moon Lens',fr:'Lentille lunaire'},
  desc:{
   en:'A lens made for seeing beyond.',
   fr:'Une lentille conçue pour voir au-delà.'
  },
  rarity:'RARE',
  symbol:'◈',
  xp:200,
  origin:{
   en:'The Observatory of Shadows',
   fr:'L’Observatoire des Ombres'
  },
  lore:{
   en:'Ancient astronomers used it to observe lights that could not be seen with the naked eye.',
   fr:'Les anciens astronomes l’utilisaient pour observer des lumières invisibles à l’œil nu.'
  },
  collection:'astral_relics',
  image:null,
  equipment:{
   slot:'artifact',
   stats:{},
   enabled:false
  }
 },
 {
  id:'compass',
  name:{en:'Astral Compass',fr:'Boussole astrale'},
  desc:{
   en:'A relic said to point toward forgotten places.',
   fr:'Une relique qui indiquerait les lieux oubliés.'
  },
  rarity:'EPIC',
  symbol:'✥',
  xp:250,
  origin:{
   en:'The Astral Desert',
   fr:'Le Désert astral'
  },
  lore:{
   en:'Its needle ignores north and points toward places lost beyond the boundaries of the known world.',
   fr:'Son aiguille ignore le nord et indique des lieux perdus au-delà des frontières du monde connu.'
  },
  collection:'astral_relics',
  image:null,
  equipment:{
   slot:'accessory',
   stats:{},
   enabled:false
  }
 },
 {
  id:'crown',
  name:{en:'Forgotten Crown',fr:'Couronne oubliée'},
  desc:{
   en:'Its kingdom has vanished from history.',
   fr:'Son royaume a disparu de l’histoire.'
  },
  rarity:'EPIC',
  symbol:'♕',
  xp:300,
  origin:{
   en:'The Palace of the Last Pharaoh',
   fr:'Le Palais du Dernier Pharaon'
  },
  lore:{
   en:'A royal crown preserved beneath the sands. Its owner is absent from every surviving chronicle.',
   fr:'Une couronne royale préservée sous les sables. Son propriétaire ne figure dans aucune chronique conservée.'
  },
  collection:'royal_legacy',
  image:null,
  equipment:{
   slot:'head',
   stats:{},
   enabled:false
  }
 },
 {
  id:'hourglass',
  name:{en:'Glass of Hours',fr:'Sablier des heures'},
  desc:{
   en:'Its sand never falls the same way twice.',
   fr:'Son sable ne s’écoule jamais deux fois pareil.'
  },
  rarity:'LEGENDARY',
  symbol:'⌛',
  xp:350,
  origin:{
   en:'The Temple of Lost Time',
   fr:'Le Temple du Temps perdu'
  },
  lore:{
   en:'Legend says its sand was gathered from the final hour of an ancient civilization.',
   fr:'La légende raconte que son sable fut recueilli durant la dernière heure d’une ancienne civilisation.'
  },
  collection:'temporal_relics',
  image:null,
  equipment:{
   slot:'artifact',
   stats:{},
   enabled:false
  }
 },
 {
  id:'heart',
  name:{en:'Ember Heart',fr:'Cœur de braise'},
  desc:{
   en:'A warm light sealed in ancient stone.',
   fr:'Une lumière chaude scellée dans la pierre.'
  },
  rarity:'LEGENDARY',
  symbol:'♥',
  xp:400,
  origin:{
   en:'The Furnace of the Deep',
   fr:'La Forge des Profondeurs'
  },
  lore:{
   en:'A fragment of an ancient power that continues to burn beneath layers of black stone.',
   fr:'Un fragment d’une puissance ancienne qui continue de brûler sous des couches de pierre noire.'
  },
  collection:'primordial_relics',
  image:null,
  equipment:{
   slot:'artifact',
   stats:{},
   enabled:false
  }
 },
 {
  id:'star',
  name:{en:'Eternal Star',fr:'Étoile éternelle'},
  desc:{
   en:'The final piece of the First Archive.',
   fr:'La dernière pièce des Archives premières.'
  },
  rarity:'MYTHIC',
  symbol:'✧',
  xp:500,
  origin:{
   en:'The First Archive',
   fr:'Les Archives premières'
  },
  lore:{
   en:'The oldest relic ever recorded. Its true purpose remains unknown, even to the keepers of the Archive.',
   fr:'La plus ancienne relique jamais répertoriée. Sa véritable fonction reste inconnue, même des gardiens des Archives.'
  },
  collection:'primordial_relics',
  image:null,
  equipment:{
   slot:'artifact',
   stats:{},
   enabled:false
  }
 }
];


const I18N = {
 en:{season:'SEASON 01 · THE FIRST ARCHIVE',heroTitle:'Your legacy<br><em>starts here.</em>',heroText:'Discover artifacts. Master challenges. Build a collection worth remembering.',startChallenge:'Start today’s challenge',overview:'OVERVIEW',yourProgress:'Your progress',artifacts:'ARTIFACTS',complete:'COMPLETE',featured:'FEATURED',featuredArtifact:'Featured artifact',viewAll:'View all ↗',rare:'RARE',featuredDescription:'A relic said to point toward forgotten places.',theArchive:'THE ARCHIVE',collectionTitle:'Your collection',collectionText:'Ten artifacts. One archive. Every discovery is earned.',archiveProgress:'ARCHIVE PROGRESS',dailyTrial:'DAILY TRIAL',challengeTitle:'The daily challenge',challengeText:'Solve the puzzle to earn XP. One completed challenge per day.',logicTrial:'LOGIC TRIAL',yourQuestion:'YOUR QUESTION',checkAnswer:'Check answer',fairPlay:'Fair play: the answer and reward are fixed. No paid chance mechanics.',identity:'IDENTITY',yourProfile:'Your profile',profileText:'Your progress is saved on this device.',archivist:'New Archivist',foundingMember:'FOUNDING MEMBER · SEASON 01',nextLevel:'NEXT LEVEL',yourData:'Your data',dataText:'This prototype stores progress locally in your browser. No account or server is connected.',resetProgress:'Reset progress',navHome:'Home',navCollection:'Archive',navChallenge:'Challenge',navProfile:'Profile',streak:'challenge completed',days:'challenges completed',locked:'LOCKED',unlockAt:'Unlock at',correct:'Correct. +50 XP added to your archive.',wrong:'Not quite. Try again.',alreadyDone:'Today’s challenge is complete. Come back tomorrow.',choose:'Choose an answer first.',resetConfirm:'Reset all local VAULT progress?',resetDone:'Your progress has been reset.',level:'LEVEL',levelUp:'Level up!',challengeDone:'Completed today',notYet:'Not unlocked yet'},
 fr:{season:'SAISON 01 · LES PREMIÈRES ARCHIVES',heroTitle:'Votre héritage<br><em>commence ici.</em>',heroText:'Découvrez des artefacts. Relevez des défis. Construisez une collection mémorable.',startChallenge:'Lancer le défi du jour',overview:'APERÇU',yourProgress:'Votre progression',artifacts:'ARTEFACTS',complete:'COMPLÉTÉ',featured:'À LA UNE',featuredArtifact:'Artefact à découvrir',viewAll:'Tout voir ↗',rare:'RARE',featuredDescription:'Une relique qui indiquerait les lieux oubliés.',theArchive:'LES ARCHIVES',collectionTitle:'Votre collection',collectionText:'Dix artefacts. Une archive. Chaque découverte se mérite.',archiveProgress:'PROGRESSION DES ARCHIVES',dailyTrial:'ÉPREUVE DU JOUR',challengeTitle:'Le défi quotidien',challengeText:'Résolvez l’énigme pour gagner des XP. Un défi validé par jour.',logicTrial:'ÉPREUVE DE LOGIQUE',yourQuestion:'VOTRE QUESTION',checkAnswer:'Vérifier la réponse',fairPlay:'Jeu équitable : réponse et récompense fixes. Aucun hasard payant.',identity:'IDENTITÉ',yourProfile:'Votre profil',profileText:'Votre progression est enregistrée sur cet appareil.',archivist:'Nouvel archiviste',foundingMember:'MEMBRE FONDATEUR · SAISON 01',nextLevel:'NIVEAU SUIVANT',yourData:'Vos données',dataText:'Cette version enregistre votre progression dans le navigateur. Aucun compte ni serveur connecté.',resetProgress:'Réinitialiser',navHome:'Accueil',navCollection:'Archives',navChallenge:'Défi',navProfile:'Profil',streak:'défi terminé',days:'défis terminés',locked:'VERROUILLÉ',unlockAt:'Débloqué à',correct:'Exact. +50 XP ajoutés à vos archives.',wrong:'Pas tout à fait. Réessayez.',alreadyDone:'Le défi du jour est terminé. Revenez demain.',choose:'Choisissez d’abord une réponse.',resetConfirm:'Réinitialiser toute la progression VAULT locale ?',resetDone:'Votre progression a été réinitialisée.',level:'NIVEAU',levelUp:'Nouveau niveau !',challengeDone:'Terminé aujourd’hui',notYet:'Pas encore débloqué'}
};

const QUESTION = {
 en:{q:'Which number comes next?',rule:'Add 3 to each number to get the next one.',prompt:'Select your answer:',sequence:['18','21','24','27'],answers:['30','31','32','33'],correct:0},
 fr:{q:'Quel nombre vient ensuite ?',rule:'On ajoute 3 à chaque nombre pour obtenir le suivant.',prompt:'Sélectionnez votre réponse :',sequence:['18','21','24','27'],answers:['30','31','32','33'],correct:0}
};

const STORAGE_KEY='vault_mvp_01';
let state=loadState();
let language=state.language||'fr';
let selectedAnswer=null;
let toastTimer;


function freshState(){
 return {
  xp:0,
  completedDays:[],
  unlocked:['coin'],
  language:'fr',
  profileName:'Archiviste',
  avatar:'🗝️',

  rpg:{
   equipment:{
    head:null,
    face:null,
    torso:null,
    hands:null,
    legs:null,
    feet:null,
    mainHand:null,
    offHand:null,
    back:null,
    accessory:null
   },

   appearance:{
    skin:'default',
    hair:'default',
    eyes:'default'
   },

   baseStats:{
    vitality:10,
    strength:5,
    defense:5,
    magic:5,
    luck:5
   }
  }
 };
}

function loadState(){
 try{
  const savedData=JSON.parse(
   localStorage.getItem(STORAGE_KEY)||'{}'
  );

  const saved=savedData && typeof savedData==='object'
   ? savedData
   : {};

  const defaults=freshState();

  return {
   ...defaults,
   ...saved,

   rpg:{
    ...defaults.rpg,
    ...(saved.rpg||{}),

    equipment:{
     ...defaults.rpg.equipment,
     ...(saved.rpg?.equipment||{})
    },

    appearance:{
     ...defaults.rpg.appearance,
     ...(saved.rpg?.appearance||{})
    },

    baseStats:{
     ...defaults.rpg.baseStats,
     ...(saved.rpg?.baseStats||{})
    }
   }
  };
 }catch{
  return freshState();
 }
}
function saveState(){localStorage.setItem(STORAGE_KEY,JSON.stringify(state))}
function t(key){return I18N[language][key]??key}
function todayKey(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}

/* VAULT 1.4 — STREAK SYSTEM */

function getVaultStreak14(){
 const completed=[...new Set(state.completedDays)].sort();

 if(completed.length===0)return 0;

 const lastDate=new Date(completed[completed.length-1]+"T12:00:00");
 const today=new Date(todayKey()+"T12:00:00");

 const difference=Math.round((today-lastDate)/86400000);

 if(difference>1)return 0;

 let streak=1;

 for(let i=completed.length-1;i>0;i--){
  const current=new Date(completed[i]+"T12:00:00");
  const previous=new Date(completed[i-1]+"T12:00:00");

  const days=Math.round((current-previous)/86400000);

  if(days===1){
   streak++;
  }else{
   break;
  }
 }

 return streak;
}

function level(){return Math.floor(state.xp/100)+1}
function unlockedCount(){return state.unlocked.length}

function render(){
 document.documentElement.lang=language;
 document.querySelectorAll('[data-i18n]').forEach(el=>{
  const key=el.dataset.i18n;
  if(I18N[language][key]!==undefined)el.innerHTML=I18N[language][key]
 });
 document.getElementById('languageButton').textContent=language==='en'?'FR':'EN';
 document.getElementById('levelChip').textContent=`${t('level')} ${level()}`;
 document.getElementById('xpValue').textContent=state.xp;
 document.getElementById('artifactValue').textContent=`${unlockedCount()}/10`;
 document.getElementById('collectionValue').textContent=`${Math.round(unlockedCount()/10*100)}%`;
 document.getElementById('collectionProgressText').textContent=`${unlockedCount()} / 10`;
 document.getElementById('collectionProgressBar').style.width=`${unlockedCount()*10}%`;
 document.getElementById('profileLevel').textContent=String(level()).padStart(2,'0');
 const rankElement=document.getElementById('profileRank');
 if(rankElement)rankElement.textContent=window.getArchivistRank
 ? window.getArchivistRank()
 : 'Novice';
 const inLevel=state.xp%100;
 document.getElementById('levelProgressText').textContent=`${inLevel} / 100 XP`;
 document.getElementById('levelProgressBar').style.width=`${inLevel}%`;
 document.getElementById('streakLabel').textContent=`${state.completedDays.length} ${state.completedDays.length===1?t('streak'):t('days')}`;
 renderArtifacts();
 renderRPG();
 renderChallenge();
}


function renderRPG(){
 const rpg = state.rpg || {};
 const stats = rpg.baseStats || {};

 const avatar = document.getElementById('rpgAvatarPreview');
 const name = document.getElementById('rpgCharacterName');
 const characterLevel = document.getElementById('rpgCharacterLevel');

 if(!avatar || !name || !characterLevel) return;

 avatar.textContent = state.avatar || '🗝️';
 name.textContent = state.profileName || 'Archiviste';
 characterLevel.textContent = `Niveau ${String(level()).padStart(2,'0')}`;

 document.getElementById('rpgVitality').textContent = stats.vitality ?? 10;
 document.getElementById('rpgStrength').textContent = stats.strength ?? 5;
 document.getElementById('rpgDefense').textContent = stats.defense ?? 5;
 document.getElementById('rpgMagic').textContent = stats.magic ?? 5;
 document.getElementById('rpgLuck').textContent = stats.luck ?? 5;
 
 const equipment = rpg.equipment || {};

 document.querySelectorAll('[data-rpg-slot]').forEach(element => {
  const slot = element.dataset.rpgSlot;
  element.classList.remove('rpg-selected-slot');
element.onclick = null;
  const itemId = equipment[slot];
  const item = ARTIFACTS.find(a => a.id === itemId);

  const labels = {
   head:'👑 Tête',
   face:'🎭 Visage',
   torso:'🧥 Torse',
   hands:'🧤 Mains',
   legs:'👖 Jambes',
   feet:'👢 Pieds',
   mainHand:'⚔️ Arme',
   offHand:'🛡️ Main secondaire',
   back:'🎒 Dos',
   accessory:'💍 Accessoire'
  };

  element.innerHTML = item
   ? `${labels[slot]} <strong>${item.symbol} ${item.name[language]}</strong>`
   : `${labels[slot]} <strong>—</strong>`;
 });

}


function openRPGEquipmentPicker(slot){

 const picker = document.getElementById('rpgEquipmentPicker');
 const itemsContainer = document.getElementById('rpgPickerItems');
 const pickerTitle = document.getElementById('rpgPickerTitle');

 if(!picker || !itemsContainer || !pickerTitle) return;

 const labels = {
  head:'👑 Tête',
  face:'🎭 Visage',
  torso:'🧥 Torse',
  hands:'🧤 Mains',
  legs:'👖 Jambes',
  feet:'👢 Pieds',
  mainHand:'⚔️ Arme',
  offHand:'🛡️ Main secondaire',
  back:'🎒 Dos',
  accessory:'💍 Accessoire'
 };

 pickerTitle.textContent = `Choisir : ${labels[slot]}`;
 itemsContainer.innerHTML = '';

 const available = ARTIFACTS.filter(item =>
  state.unlocked.includes(item.id) &&
  item.equipment?.enabled === true &&
  item.equipment.slot === slot
 );

 if(available.length === 0){
  itemsContainer.innerHTML = '<p class="muted">Aucun équipement disponible pour cet emplacement.</p>';
 }

 available.forEach(item => {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = `${item.symbol} ${item.name[language]}`;
  button.addEventListener('click', () => {
   state.rpg.equipment[slot] = item.id;
   saveState();
   renderRPG();
   picker.hidden = true;
  });
  itemsContainer.appendChild(button);
 });

 picker.hidden = false;
}

document.querySelectorAll('[data-rpg-slot]').forEach(element => {
 if(element.dataset.rpgClickReady === 'true') return;

 element.dataset.rpgClickReady = 'true';

 element.addEventListener('click', () => {

  document.querySelectorAll('[data-rpg-slot]').forEach(el => {
   el.classList.remove('rpg-selected-slot');
  });

  element.classList.add('rpg-selected-slot');

  openRPGEquipmentPicker(element.dataset.rpgSlot);

 });
});

document.getElementById('rpgPickerClose')?.addEventListener('click', () => {
 document.getElementById('rpgEquipmentPicker').hidden = true;
});

document.getElementById('rpgUnequipButton')?.addEventListener('click', () => {
 const picker = document.getElementById('rpgEquipmentPicker');
 const slot = document.querySelector('[data-rpg-slot].rpg-selected-slot');

 if(!slot) return;

 state.rpg.equipment[slot.dataset.rpgSlot] = null;
 saveState();
 renderRPG();
 picker.hidden = true;
});

function renderArtifacts(){
 const grid=document.getElementById('artifactGrid');
 grid.innerHTML='';

 ARTIFACTS.forEach(a=>{
  const unlocked=state.unlocked.includes(a.id);
  const card=document.createElement('article');

  card.className=`artifact-card panel rarity-card-${a.rarity.toLowerCase()} ${unlocked?'':'locked'}`;

  card.innerHTML=`
   <span class="unlock-tag">${unlocked?'✓':t('locked')}</span>

   ${
    unlocked
     ? `<img class="artifact-image" src="./images/${a.id}.png" alt="${a.name[language]}">`
     : `<div class="artifact-symbol">?</div>
        <span class="rarity rarity-${a.rarity.toLowerCase()}">${a.rarity}</span>`
   }

   <h3>${unlocked?a.name[language]:'???'}</h3>
   <p class="muted">${unlocked?a.desc[language]:`${t('unlockAt')} ${a.xp} XP`}</p>
  `;

  grid.appendChild(card);
 });

 const featured=ARTIFACTS[5];
const has=state.unlocked.includes(featured.id);

const featuredImage=document.getElementById('featuredImage');

featuredImage.src=`./images/${featured.id}${has?'2':'3'}.png`;
featuredImage.alt=has?featured.name[language]:'Locked artifact';

document.getElementById('featuredLock').textContent=has?'✓':'⌑';
}


function renderChallenge(){
 const done=state.completedDays.includes(todayKey());
 const q=window.activeQuestion()[language];
 document.getElementById('questionText').textContent=q.q;
 document.getElementById('sequenceRule').textContent=q.rule;
 document.getElementById('answerPrompt').textContent=q.prompt;
 document.getElementById('numberSequence').innerHTML=q.sequence.map(n=>`<span>${n}</span>`).join('<i>→</i>')+'<i>→</i><strong>?</strong>';
 const grid=document.getElementById('answerGrid');
 grid.innerHTML='';
 q.answers.forEach((answer,index)=>{
  const b=document.createElement('button');
  b.className='answer-option'+(selectedAnswer===index?' selected':'');
  b.textContent=answer;
  b.disabled=done;
  b.addEventListener('click',()=>{selectedAnswer=index;renderChallenge()});
  grid.appendChild(b)
 });
 document.getElementById('submitAnswer').disabled=done;
 document.getElementById('submitAnswer').style.opacity=done?'.5':'1';
 document.getElementById('challengeFoot').textContent=done?t('challengeDone'):'+50 XP · '+(language==='fr'?'Une seule validation par jour':'One completion per day');
 if(done){
  document.getElementById('feedback').textContent=t('alreadyDone');
  document.getElementById('feedback').className='feedback'
 }else if(!document.getElementById('feedback').classList.contains('error')){
  document.getElementById('feedback').textContent='';
  document.getElementById('feedback').className='feedback'
 }
}

function completeChallenge(){
 if(state.completedDays.includes(todayKey())){showToast(t('alreadyDone'));return}
 if(selectedAnswer===null){showToast(t('choose'));return}
if(selectedAnswer!==window.activeQuestion()[language].correct){  const f=document.getElementById('feedback');
  f.textContent=t('wrong');
  f.className='feedback error';
  return
 }
 const oldLevel=level();
const earnedXP=getVaultDifficultyReward13();

state.xp+=earnedXP;
state.completedDays.push(todayKey());
 ARTIFACTS.forEach(a=>{
  if(state.xp>=a.xp&&!state.unlocked.includes(a.id))state.unlocked.push(a.id)
 });
 saveState();
 render();
 showToast(
 level()>oldLevel
  ?t("levelUp")
  :text("Bravo ! +"+earnedXP+" XP","Well done! +"+earnedXP+" XP")
)
 selectedAnswer=null;
}

function showToast(message){
 const el=document.getElementById('toast');
 el.textContent=message;
 el.classList.add('show');
 clearTimeout(toastTimer);
 toastTimer=setTimeout(()=>el.classList.remove('show'),2400)
}


/* =========================================
   VAULT — PROFILE HUB NAVIGATION
========================================= */

(() => {
  const hub = document.getElementById('vaultProfileHub');
  const dashboard = document.getElementById('vaultProfileDashboard');
  const panel = document.getElementById('vaultProfileCategoryPanel');
  const title = document.getElementById('vaultProfileCategoryTitle');
  const content = document.getElementById('vaultProfileCategoryContent');

  if (!hub || !dashboard || !panel || !title || !content) return;

  const categories = {
    achievements: '🏆 Succès & trophées',
    rpg: '⚔️ Personnage RPG',
    missions: '📜 Missions secondaires',
    awakening: '✨ Éveil des reliques',
    titles: '🏅 Titres',
    relics: '💎 Collection de reliques',
    games: '🎮 Maîtrise des jeux',
    stats: '📊 Statistiques',
    daily: '🎁 Récompenses quotidiennes',
    settings: '⚙️ Données & paramètres'
  };

  function openCategory(category) {
    if (!categories[category]) return;

    const alreadyOpen =
      !panel.hidden &&
      panel.dataset.activeCategory === category;

    if (alreadyOpen) {
      closeCategory();
      return;
    }

    title.textContent = categories[category];
    panel.dataset.activeCategory = category;

    dashboard.hidden = false;
    panel.hidden = false;

    content.querySelectorAll('[data-profile-panel]').forEach(item => {
      item.hidden = item.dataset.profilePanel !== category;
    });

    hub.querySelectorAll('[data-profile-category]').forEach(button => {
      button.classList.toggle(
        'active',
        button.dataset.profileCategory === category
      );
    });
  }

  function closeCategory() {
    panel.hidden = true;
    panel.dataset.activeCategory = '';

    hub.querySelectorAll('[data-profile-category]').forEach(button => {
      button.classList.remove('active');
    });
  }

  hub.querySelectorAll('[data-profile-category]').forEach(button => {
    button.addEventListener('click', () => {
      openCategory(button.dataset.profileCategory);
    });
  });
})();

/* =========================================
   VAULT — CINEMATIC NAVIGATION 4.0
========================================= */

function go(tab) {
  const current = document.querySelector('.view.active');
  const target = document.getElementById(`${tab}View`);

  if (!target || current === target || go._busy) return;

  go._busy = true;

  // Récupération du coffre original
  const originalDoor = document.querySelector('.vault-door');

  // Création de l'écran cinématique
  const stage = document.createElement('div');
  stage.className = 'vault-transition-stage';

  if (originalDoor) {
    const door = originalDoor.cloneNode(true);

    door.classList.add('vault-transition-door');
    door.style.transform = '';
    door.style.animation = '';

    stage.appendChild(door);
  }

  document.body.appendChild(stage);

  // Lancement du zoom après ouverture
  setTimeout(() => {
    stage.classList.add('vault-zoom');
  }, 1850);

  // Changement de page pendant le zoom
  setTimeout(() => {

    document.querySelectorAll('.view').forEach(view => {
      view.classList.remove(
        'active',
        'portal-leave',
        'portal-arrive',
        'vault-page-arrive'
      );
    });

    target.classList.add('active', 'vault-page-arrive');

    document.querySelectorAll('.nav-item').forEach(button => {
      button.classList.toggle(
        'active',
        button.dataset.tab === tab
      );
    });

    window.scrollTo({ top: 0, behavior: 'instant' });

  }, 2200);

  // Fin de la séquence
  setTimeout(() => {
    stage.remove();
    target.classList.remove('vault-page-arrive');
    go._busy = false;
  }, 2850);
}


document.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.tab)));
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.go)));
document.getElementById('submitAnswer').addEventListener('click',()=>completeChallenge());

document.getElementById('languageButton').addEventListener('click',()=>{
 language=language==='en'?'fr':'en';
 state.language=language;
 selectedAnswer=null;
 document.getElementById('feedback').textContent='';
 document.getElementById('feedback').className='feedback';
 saveState();
 render()
});

document.getElementById('resetButton').addEventListener('click',()=>{
 if(confirm(t('resetConfirm'))){
  state=freshState();
  state.language=language;
  selectedAnswer=null;
  saveState();
  render();
  showToast(t('resetDone'))
 }
});

if('serviceWorker' in navigator && location.protocol.startsWith('http')){
 window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}))
}


/* =========================================
   VAULT — DEVELOPER EDITION 0.2
========================================= */

(()=>{
 const DEV={enabled:true,logs:[],panel:null};

 const devText={
  en:{
   title:"DEVELOPER CONSOLE",subtitle:"VAULT SYSTEM CONTROL",xp:"EXPERIENCE CONTROL",
   add:"ADD XP",remove:"REMOVE XP",amount:"XP amount",inventory:"ARTIFACT CONTROL",
   artifact:"Select artifact",unlock:"UNLOCK ARTIFACT",lock:"LOCK ARTIFACT",
   tests:"TEST ENVIRONMENT",reward:"SIMULATE +50 XP",clearDay:"RESET DAILY CHALLENGE",
   data:"DATA INSPECTOR",refresh:"REFRESH DATA",copy:"COPY SAVE DATA",
   reset:"RESET ALL PROGRESS",close:"CLOSE CONSOLE",logs:"SYSTEM LOG",
   success:"Operation completed",confirm:"Are you sure?",copied:"Save data copied"
  },
  fr:{
   title:"CONSOLE DÉVELOPPEUR",subtitle:"CONTRÔLE DU SYSTÈME VAULT",
   xp:"GESTION DE L'EXPÉRIENCE",add:"AJOUTER DES XP",remove:"RETIRER DES XP",
   amount:"Quantité de XP",inventory:"GESTION DES ARTEFACTS",
   artifact:"Sélectionner un artefact",unlock:"DÉBLOQUER",lock:"VERROUILLER",
   tests:"ENVIRONNEMENT DE TEST",reward:"SIMULER +50 XP",
   clearDay:"RÉINITIALISER LE DÉFI DU JOUR",data:"INSPECTEUR DE DONNÉES",
   refresh:"ACTUALISER",copy:"COPIER LA SAUVEGARDE",
   reset:"RÉINITIALISER TOUTE LA PARTIE",close:"FERMER LA CONSOLE",
   logs:"JOURNAL SYSTÈME",success:"Opération effectuée",
   confirm:"Êtes-vous sûr ?",copied:"Sauvegarde copiée"
  }
 };

 const tx=key=>devText[language][key]||key;

 function log(message){
  DEV.logs.unshift({time:new Date().toLocaleTimeString(),message});
  DEV.logs=DEV.logs.slice(0,30);
  const area=document.getElementById("devLogs");
  if(area){
   area.innerHTML=DEV.logs.map(item=>`<div class="dev-log-line"><span>${item.time}</span> ${item.message}</div>`).join("")
  }
 }

 function addStyles(){
  if(document.getElementById("vaultDevStyles"))return;
  const style=document.createElement("style");
  style.id="vaultDevStyles";
  style.textContent=`
   #vaultDevButton{position:fixed;bottom:22px;right:22px;z-index:9000;background:#171c2b;color:#b7a5ff;border:1px solid #6654a8;border-radius:10px;padding:11px 16px;font-size:11px;font-weight:800;letter-spacing:1.5px;cursor:pointer;box-shadow:0 8px 30px #0008}
   #vaultDevOverlay{position:fixed;inset:0;z-index:10000;display:none;align-items:center;justify-content:center;padding:18px;background:rgba(3,5,12,.88);backdrop-filter:blur(12px)}
   #vaultDevOverlay.active{display:flex}
   #vaultDevPanel{width:min(760px,100%);max-height:90vh;overflow-y:auto;background:#101522;color:#f2f3fa;border:1px solid #343d54;border-radius:18px;padding:25px;box-shadow:0 25px 100px #000b;font-family:inherit}
   .vault-library-field textarea{width:100%;box-sizing:border-box;padding:11px;background:#0c1220;border:1px solid #3a4660;border-radius:7px;color:white;font-size:13px;font-family:inherit;resize:vertical;line-height:1.5}
   .dev-header{display:flex;justify-content:space-between;align-items:center;gap:15px;margin-bottom:24px}
   .dev-header h2{font-size:20px;letter-spacing:2px;margin:0}
   .dev-subtitle{color:#929db5;font-size:10px;letter-spacing:2px;margin-top:7px}
   .dev-status{color:#77e6b0;font-size:10px;letter-spacing:1px}
   .dev-section{background:#171f30;border:1px solid #2d374c;border-radius:12px;padding:17px;margin-bottom:13px}
   .dev-section h3{color:#b7a5ff;font-size:11px;letter-spacing:1.5px;margin:0 0 15px}
   .dev-row{display:flex;flex-wrap:wrap;gap:9px;margin-bottom:10px}
   .dev-row:last-child{margin-bottom:0}
   .dev-input,.dev-select{min-width:0;flex:1;padding:11px;background:#0c1220;border:1px solid #3a4660;border-radius:7px;color:white}
   .dev-action{padding:11px 14px;border-radius:7px;border:1px solid #6654a8;background:#30264f;color:white;font-size:10px;font-weight:800;letter-spacing:.6px;cursor:pointer}
   .dev-action:hover{background:#493875}
   .dev-action.danger{background:#40212c;border-color:#854052}
   .dev-data{white-space:pre-wrap;overflow-wrap:anywhere;max-height:180px;overflow:auto;background:#090e18;padding:12px;border-radius:8px;color:#a9bdd8;font-size:11px}
   .dev-log-line{padding:5px 0;border-bottom:1px solid #293246;color:#c6d1e5;font-size:11px}
   .dev-log-line span{color:#8794ac;margin-right:8px}
   @media(max-width:500px){#vaultDevPanel{padding:16px}.dev-row{flex-direction:column}.dev-action{width:100%}}
  `;
  document.head.appendChild(style)
 }

 // =========================================
// VAULT — DEVELOPER ACCESS
// =========================================

// =========================================
// VAULT — CREATOR DEVICE ACCESS
// =========================================

const VAULT_DEV_ACCESS =
  localStorage.getItem("vault_creator_device") === "FLEM_CREATOR";
 
 function createConsole(){
  if(document.getElementById("vaultDevOverlay"))return;
  const button=document.createElement("button");
  button.id="vaultDevButton";
  button.textContent="⚙ DEV MODE";
  button.addEventListener("click",openConsole);
  document.body.appendChild(button);
   
  // VAULT — DEV BUTTON FLOATING POSITION
  const devMobileStyle = document.createElement("style");

  devMobileStyle.textContent = `
    #vaultDevButton {
      position: fixed !important;
      top: 58px !important;
      right: 12px !important;
      bottom: auto !important;
      left: auto !important;
      width: auto !important;
      min-width: 0 !important;
      max-width: 125px !important;
      padding: 8px 11px !important;
      margin: 0 !important;
      border-radius: 20px !important;
      font-size: 10px !important;
      letter-spacing: 1px !important;
      z-index: 9998 !important;
      opacity: .78;
      box-shadow: 0 4px 18px #0008 !important;
      transition: opacity .2s, transform .2s !important;
    }

    #vaultDevButton:active {
      opacity: 1;
      transform: scale(.96);
    }

    @media (min-width: 761px) {
  #vaultDevButton {
    position: fixed !important;
    top: 58px !important;
    right: 12px !important;
    bottom: auto !important;
    left: auto !important;
    display: block !important;
    z-index: 9998 !important;
  }
}
  `;

  document.head.appendChild(devMobileStyle);


  const overlay=document.createElement("div");
  overlay.id="vaultDevOverlay";
  overlay.innerHTML=`
   <div id="vaultDevPanel">
    <div class="dev-header">
     <div><h2 id="devTitle"></h2><div class="dev-subtitle">${tx("subtitle")}</div></div>
     <span class="dev-status">● SYSTEM ONLINE</span>
    </div>
    <div class="dev-section">
     <h3>${tx("xp")}</h3>
     <div class="dev-row">
      <input id="devXpAmount" class="dev-input" type="number" min="1" value="50">
      <button class="dev-action" id="devAddXp">${tx("add")}</button>
      <button class="dev-action danger" id="devRemoveXp">${tx("remove")}</button>
     </div>
    </div>
    <div class="dev-section">
     <h3>${tx("inventory")}</h3>
     <div class="dev-row">
      <select id="devArtifact" class="dev-select"></select>
      <button class="dev-action" id="devUnlock">${tx("unlock")}</button>
      <button class="dev-action danger" id="devLock">${tx("lock")}</button>
     </div>
    </div>
    <div class="dev-section">
     <h3>${tx("tests")}</h3>
     <div class="dev-row">
      <button class="dev-action" id="devReward">${tx("reward")}</button>
      <button class="dev-action" id="devClearDay">${tx("clearDay")}</button>
     </div>
    </div>
    <div class="dev-section">
     <h3>${tx("data")}</h3>
     <div class="dev-row">
      <button class="dev-action" id="devRefresh">${tx("refresh")}</button>
      <button class="dev-action" id="devCopy">${tx("copy")}</button>
     </div>
     <pre class="dev-data" id="devData"></pre>
    </div>
    <div class="dev-section"><h3>${tx("logs")}</h3><div id="devLogs"></div></div>
    <div class="dev-row">
     <button class="dev-action danger" id="devReset">${tx("reset")}</button>
     <button class="dev-action" id="devClose">${tx("close")}</button>
    </div>
   </div>
  `;
  document.body.appendChild(overlay);

  document.getElementById("devClose").onclick=closeConsole;
  overlay.addEventListener("click",event=>{if(event.target===overlay)closeConsole()});

  document.getElementById("devAddXp").onclick=()=>{
   const amount=Math.floor(Number(document.getElementById("devXpAmount").value));
   if(!Number.isFinite(amount)||amount<1)return;
   const previous=level();
   state.xp+=amount;
   unlockEligibleArtifacts();
   saveState();
   render();
   log(`+${amount} XP`);
   if(level()>previous)log("LEVEL UP");
   refreshData()
  };

  document.getElementById("devRemoveXp").onclick=()=>{
   const amount=Math.floor(Number(document.getElementById("devXpAmount").value));
   if(!Number.isFinite(amount)||amount<1)return;
   state.xp=Math.max(0,state.xp-amount);
   saveState();
   render();
   log(`-${amount} XP`);
   refreshData()
  };

  document.getElementById("devUnlock").onclick=()=>{
   const id=document.getElementById("devArtifact").value;
   if(!state.unlocked.includes(id)){
    state.unlocked.push(id);
    saveState();
    render();
    log(`ARTIFACT UNLOCKED: ${id}`)
   }
   refreshData()
  };

  document.getElementById("devLock").onclick=()=>{
   const id=document.getElementById("devArtifact").value;
   if(id==="coin"){log("BASE ARTIFACT CANNOT BE LOCKED");return}
   state.unlocked=state.unlocked.filter(item=>item!==id);
   saveState();
   render();
   log(`ARTIFACT LOCKED: ${id}`);
   refreshData()
  };

  document.getElementById("devReward").onclick=()=>{
   state.xp+=50;
   unlockEligibleArtifacts();
   saveState();
   render();
   log("TEST REWARD: +50 XP");
   refreshData()
  };

  document.getElementById("devClearDay").onclick=()=>{
   state.completedDays=state.completedDays.filter(day=>day!==todayKey());
   saveState();
   render();
   log("TODAY'S CHALLENGE RESET");
   refreshData()
  };

  document.getElementById("devRefresh").onclick=refreshData;

  document.getElementById("devCopy").onclick=async()=>{
   try{
    await navigator.clipboard.writeText(JSON.stringify(state,null,2));
    log(tx("copied"))
   }catch{log("CLIPBOARD ACCESS DENIED")}
  };

  document.getElementById("devReset").onclick=()=>{
   if(!confirm(t("resetConfirm")))return;
   state=freshState();
   state.language=language;
   selectedAnswer=null;
   saveState();
   render();
   log("SAVE RESET");
   refreshData()
  };

  populateArtifactSelect();
  refreshData();
  log("DEVELOPER CONSOLE INITIALIZED")
 }

 function unlockEligibleArtifacts(){
  ARTIFACTS.forEach(artifact=>{
   if(state.xp>=artifact.xp&&!state.unlocked.includes(artifact.id)){
    state.unlocked.push(artifact.id);
    log(`AUTO UNLOCK: ${artifact.id}`)
   }
  })
 }

 function populateArtifactSelect(){
  const select=document.getElementById("devArtifact");
  if(!select)return;
  select.innerHTML="";
  ARTIFACTS.forEach(artifact=>{
   const option=document.createElement("option");
   option.value=artifact.id;
   option.textContent=artifact.name[language];
   select.appendChild(option)
  })
 }

 function refreshData(){
  const area=document.getElementById("devData");
  if(!area)return;
  area.textContent=JSON.stringify({
   storageKey:STORAGE_KEY,
   xp:state.xp,
   level:level(),
   unlockedArtifacts:state.unlocked,
   completedDays:state.completedDays,
   language:language,
   artifactCount:state.unlocked.length,
   saved:Boolean(localStorage.getItem(STORAGE_KEY))
  },null,2);
  const logs=document.getElementById("devLogs");
  if(logs){
   logs.innerHTML=DEV.logs.map(item=>`<div class="dev-log-line"><span>${item.time}</span>${item.message}</div>`).join("")
  }
 }

 function openConsole(){
  document.getElementById("vaultDevOverlay").classList.add("active");
  refreshData()
 }

 function closeConsole(){
  document.getElementById("vaultDevOverlay").classList.remove("active")
 }

 document.addEventListener("keydown",event=>{
  if(!VAULT_DEV_ACCESS)return;

  if(event.ctrlKey&&event.shiftKey&&event.key.toLowerCase()==="d"){
   event.preventDefault();
   openConsole()
  }

  if(event.key==="Escape")closeConsole()
});

 function init(){
  if(VAULT_DEV_ACCESS){
    addStyles();
    createConsole();
  }
}
init();

 const originalRender=render;
 render=function(){
  originalRender();
  const title=document.getElementById("devTitle");
  if(title)title.textContent=tx("title");
  const overlay=document.getElementById("vaultDevOverlay");
  if(overlay){
   overlay.querySelectorAll("[data-dev-label]").forEach(el=>{
    el.textContent=tx(el.dataset.devLabel)
   })
  }
  populateArtifactSelect();
  refreshData()
 };
})();


/* =========================================
   VAULT — DEVELOPER EDITION 0.4
   CHALLENGE LIBRARY + TITLES + IMAGES
========================================= */

(()=>{
 const LIBRARY_KEY="vault_challenge_library_01";
 const LEGACY_KEY="vault_custom_challenge_01";

 function clone(value){return JSON.parse(JSON.stringify(value))}

 function loadLibrary(){
  try{
   const saved=JSON.parse(localStorage.getItem(LIBRARY_KEY));
   if(saved&&Array.isArray(saved.items))return saved;

   const legacy=localStorage.getItem(LEGACY_KEY);
   if(legacy){
    const question=JSON.parse(legacy);
    const item={
     id:"challenge_"+Date.now(),
     name:"Mon premier défi",
     question
    };
    return {items:[item],activeId:item.id}
   }
  }catch(error){
   console.error("VAULT library loading error:",error)
  }
  return {items:[],activeId:null}
 }

 let library=loadLibrary();
 let selectedId=library.activeId;

 function saveLibrary(){
  localStorage.setItem(LIBRARY_KEY,JSON.stringify(library))
 }

 function activeItem(){
  return library.items.find(item=>item.id===library.activeId)||null
 }

 function selectedItem(){
  return library.items.find(item=>item.id===selectedId)||null
 }

 
function activeQuestion(){
  const item=activeItem();

  if(!item)return QUESTION;

  const variants=ensureChallengeVariants(item);
  const difficulty=getVaultDifficulty13();

  return variants[difficulty]||variants.normal||item.question;
}

 window.activeQuestion = ()=>activeQuestion();

  /* VAULT 1.3 — DIFFICULTY DATA */
const VAULT_DIFFICULTIES_13={
 easy:{xp:25,fr:"Facile",en:"Easy"},
 normal:{xp:50,fr:"Normal",en:"Normal"},
 hard:{xp:100,fr:"Difficile",en:"Hard"}
};
  render();

function vaultDifficultyKey13(){
 return todayKey()+"_"+(activeItem()?.id||"original")
}

function getVaultDifficulty13(){
 if(!state.vaultDifficulty13){
  state.vaultDifficulty13={}
 }

 const saved=state.vaultDifficulty13[vaultDifficultyKey13()];

 return VAULT_DIFFICULTIES_13[saved]?saved:"normal"
}

function setVaultDifficulty13(value){
 if(!VAULT_DIFFICULTIES_13[value])return;

 if(!state.vaultDifficulty13){
  state.vaultDifficulty13={}
 }

 state.vaultDifficulty13[vaultDifficultyKey13()]=value;
 saveState()
}

  function createVaultDifficultyUI13(){
 const questionText=document.getElementById("questionText");
 if(!questionText)return;

 const parent=questionText.parentElement;
 if(document.getElementById("vaultDifficultyPanel13"))return;

 const panel=document.createElement("div");
 panel.id="vaultDifficultyPanel13";
 panel.className="vault-difficulty13";

panel.innerHTML=`
  <label for="vaultDifficultySelect13" id="vaultDifficultyLabel13"></label>
  <select id="vaultDifficultySelect13">
   <option value="easy">🟢 Easy — 25 XP</option>
   <option value="normal">🔵 Normal — 50 XP</option>
   <option value="hard">🟣 Hard — 100 XP</option>
  </select>
  <div id="vaultDifficultyReward13"></div>
 `;

 parent.insertBefore(panel,questionText);

 const select=panel.querySelector("select");

 select.addEventListener("change",()=>{
  setVaultDifficulty13(select.value);
  renderChallenge();
  updateVaultDifficultyUI13()
 });

 updateVaultDifficultyUI13()
}
  function getVaultDifficultyReward13(){
 return VAULT_DIFFICULTIES_13[getVaultDifficulty13()].xp
}

function updateVaultDifficultyUI13(){
 const panel=document.getElementById("vaultDifficultyPanel13");
 if(!panel)return;

 const select=document.getElementById("vaultDifficultySelect13");
 const label=document.getElementById("vaultDifficultyLabel13");
 const reward=document.getElementById("vaultDifficultyReward13");

 const difficulty=getVaultDifficulty13();
 const info=VAULT_DIFFICULTIES_13[difficulty];

 label.textContent=language==="fr"?"CHOISIS TA DIFFICULTÉ":"CHOOSE YOUR DIFFICULTY";

 const options={
  easy:language==="fr"?"🟢 Facile — 25 XP":"🟢 Easy — 25 XP",
  normal:language==="fr"?"🔵 Normal — 50 XP":"🔵 Normal — 50 XP",
  hard:language==="fr"?"🟣 Difficile — 100 XP":"🟣 Hard — 100 XP"
 };

 Object.keys(options).forEach(key=>{
  select.querySelector('option[value="'+key+'"]').textContent=options[key];
 });

 select.value=difficulty;
 select.disabled=false;

 reward.textContent=info[language]+" · "+info.xp+" XP";
}

function previewVaultDifficulties13(){
 const current=getVaultDifficulty13();

 const choices=[
  {label:"Facile",xp:25},
  {label:"Normal",xp:50},
  {label:"Difficile",xp:100}
 ];

 const message=choices.map(item=>
  item.label+" : "+item.xp+" XP"
 ).join("\n");

 alert("APERÇU DES DIFFICULTÉS\n\n"+message+
  "\n\nDifficulté actuellement choisie : "+current.toUpperCase()+
  "\n\nAucun XP attribué.");
}

function addDifficultyPreviewButton13(){
 const panel=document.getElementById("vaultDevPanel");
 if(!panel)return;

 if(document.getElementById("devDifficultyPreview13"))return;

 const button=document.createElement("button");
 button.id="devDifficultyPreview13";
 button.textContent="🎚️ Aperçu des difficultés";

 button.style.cssText=`
  display:block;
  width:100%;
  margin:12px 0;
  padding:12px;
  border:1px solid #8b5cf6;
  border-radius:10px;
  background:#211638;
  color:#fff;
  cursor:pointer;
 `;

 button.onclick=previewVaultDifficulties13;
 panel.appendChild(button);
}
  
 function text(fr,en){return language==="fr"?fr:en}

 function getImagePath(filename){
  if(!filename)return "";
  if(/^https?:\/\//i.test(filename))return filename;
  const clean=filename.trim().replace(/^\.?\//,"");
  return clean.startsWith("images/")?"./"+clean:"./images/"+clean
 }

 function addLibraryStyles(){
  if(document.getElementById("vaultLibraryStyles"))return;
  const style=document.createElement("style");
  style.id="vaultLibraryStyles";
  style.textContent=`
   .vault-library-field{display:flex;flex-direction:column;gap:6px;margin-bottom:12px;color:#aebbd2;font-size:11px;font-weight:700}
   .vault-library-field input,.vault-library-field select{width:100%;box-sizing:border-box;padding:11px;background:#0c1220;border:1px solid #3a4660;border-radius:7px;color:white;font-size:13px}
   .vault-library-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
   .vault-library-note{color:#929db5;font-size:11px;line-height:1.5;margin:10px 0}
   .vault-library-status{color:#77e6b0;font-size:11px;margin-top:12px}
   #editorImagePreview{display:none;width:100%;max-height:180px;object-fit:contain;margin-top:8px;border:1px solid #3a4660;border-radius:8px;background:#0c1220}
   .vault-challenge-title{text-align:center;font-size:13px;font-weight:800;letter-spacing:3px;color:#b7a5ff;margin:0 0 16px;text-transform:uppercase}
   .vault-challenge-image{display:block;width:100%;max-height:340px;object-fit:cover;border-radius:12px;margin:0 auto 20px;border:1px solid #343d54}
   @media(max-width:500px){.vault-library-grid{grid-template-columns:1fr}}
  `;
  document.head.appendChild(style)
 }

 function updateImagePreview(){
  const input=document.getElementById("editorImage");
  const preview=document.getElementById("editorImagePreview");
  if(!input||!preview)return;
  const filename=input.value.trim();
  if(!filename){
   preview.style.display="none";
   preview.removeAttribute("src");
   return
  }
  preview.onerror=()=>{preview.style.display="none"};
  preview.onload=()=>{preview.style.display="block"};
  preview.src=getImagePath(filename)
 }

 
function difficultyEditorFields13(){
 const levels=[
  {key:"easy",label:"🟢 FACILE",xp:25},
  {key:"normal",label:"🔵 NORMAL",xp:50},
  {key:"hard",label:"🟣 DIFFICILE",xp:100}
 ];

 return levels.map(level=>`
  <div class="vault-difficulty-editor" style="
   border:1px solid #554078;
   border-radius:12px;
   padding:14px;
   margin:18px 0;
   background:#171321;
  ">
  <h3 style="margin-top:0">
 ${level.label} · ${level.xp} XP
</h3>

<div class="vault-library-field">
 <label>Titre du défi en français</label>
 <input id="editorTitleFr_${level.key}" maxlength="60">
</div>

<div class="vault-library-field">
 <label>Challenge title in English</label>
 <input id="editorTitleEn_${level.key}" maxlength="60">
</div>

   <div class="vault-library-field">
    <label>Question en français</label>
    <textarea id="editorQuestionFr_${level.key}" maxlength="1000"></textarea>
   </div>

   <div class="vault-library-field">
    <label>Question en anglais</label>
    <textarea id="editorQuestionEn_${level.key}" maxlength="1000"></textarea>
   </div>

   <div class="vault-library-field">
    <label>Règle en français</label>
    <textarea id="editorRuleFr_${level.key}" maxlength="600"></textarea>
   </div>

   <div class="vault-library-field">
    <label>Règle en anglais</label>
    <textarea id="editorRuleEn_${level.key}" maxlength="600"></textarea>
   </div>

   <div class="vault-library-field">
    <label>Séquence (4 éléments)</label>
    <div class="vault-library-grid">
     <input id="editorSeq0_${level.key}" maxlength="12">
     <input id="editorSeq1_${level.key}" maxlength="12">
     <input id="editorSeq2_${level.key}" maxlength="12">
     <input id="editorSeq3_${level.key}" maxlength="12">
    </div>
   </div>

   <div class="vault-library-field">
    <label>Les 4 réponses</label>
    <div class="vault-library-grid">
     <input id="editorAnswer0_${level.key}" maxlength="40">
     <input id="editorAnswer1_${level.key}" maxlength="40">
     <input id="editorAnswer2_${level.key}" maxlength="40">
     <input id="editorAnswer3_${level.key}" maxlength="40">
    </div>
   </div>

   <div class="vault-library-field">
    <label>Bonne réponse</label>
    <select id="editorCorrect_${level.key}">
     <option value="0">Réponse 1</option>
     <option value="1">Réponse 2</option>
     <option value="2">Réponse 3</option>
     <option value="3">Réponse 4</option>
    </select>
   </div>
  </div>
 `).join("");
}

 
function createLibraryUI(){
  const panel=document.getElementById("vaultDevPanel");
  if(!panel)return;

  addDifficultyPreviewButton13();

  if(document.getElementById("vaultChallengeLibrary"))return;

  const section=document.createElement("div");
  section.className="dev-section";
  section.id="vaultChallengeLibrary";

  section.innerHTML=`
   <h3 id="libraryHeading"></h3>
   <div class="vault-library-field">
    <label id="librarySelectLabel"></label>
    <select id="librarySelect"></select>
   </div>
   <div class="dev-row">
    <button class="dev-action" id="libraryNew"></button>
    <button class="dev-action" id="libraryActivate"></button>
    <button class="dev-action danger" id="libraryDelete"></button>
   </div>
   <div class="vault-library-note" id="libraryActiveInfo"></div>
   <hr style="border-color:#293246;margin:18px 0">
   <h3 id="editorHeading"></h3>

   <div class="vault-library-field">
    <label id="editorNameLabel"></label>
    <input id="editorName" maxlength="60">
   </div>

   <div class="vault-library-field">
    <label id="editorTitleFrLabel"></label>
    <input id="editorTitleFr" maxlength="60">
   </div>

   <div class="vault-library-field">
    <label id="editorTitleEnLabel"></label>
    <input id="editorTitleEn" maxlength="60">
   </div>

   <div class="vault-library-field">
    <label id="editorImageLabel"></label>
    <input id="editorImage" maxlength="200" placeholder="coffre.jpg">
    <div class="vault-library-note">Place l'image dans le dossier images/ à la racine du projet. Tu peux aussi coller une URL d'image.</div>
    <img id="editorImagePreview" alt="Aperçu de l'image du défi">
   </div>

  
   <div class="vault-library-field">
    <label id="editorVariantLabel"></label>
    <select id="editorVariant">
     <option value="easy">Facile</option>
     <option value="normal" selected>Normal</option>
     <option value="hard">Difficile</option>
    </select>
   </div>

   <div class="vault-library-field">
    <label id="editorQuestionFrLabel"></label>
    <textarea id="editorQuestionFr" maxlength="1000"></textarea>
   </div>
   <div class="vault-library-field">
    <label id="editorQuestionEnLabel"></label>
    <textarea id="editorQuestionEn" maxlength="1000"></textarea>
   </div>
   <div class="vault-library-field">
    <label id="editorRuleFrLabel"></label>
    <textarea id="editorRuleFr" maxlength="600"></textarea>
   </div>
   <div class="vault-library-field">
    <label id="editorRuleEnLabel"></label>
    <textarea id="editorRuleEn" maxlength="600"></textarea>
   </div>
   <div class="vault-library-field">
    <label id="editorSequenceLabel"></label>
    <div class="vault-library-grid">
     <input id="editorSeq0" maxlength="12">
     <input id="editorSeq1" maxlength="12">
     <input id="editorSeq2" maxlength="12">
     <input id="editorSeq3" maxlength="12">
    </div>
   </div>
   <div class="vault-library-field">
    <label id="editorAnswersLabel"></label>
    <div class="vault-library-grid">
     <input id="editorAnswer0" maxlength="40">
     <input id="editorAnswer1" maxlength="40">
     <input id="editorAnswer2" maxlength="40">
     <input id="editorAnswer3" maxlength="40">
    </div>
   </div>
   <div class="vault-library-field">
    <label id="editorCorrectLabel"></label>
    <select id="editorCorrect">
     <option value="0">Réponse 1</option>
     <option value="1">Réponse 2</option>
     <option value="2">Réponse 3</option>
     <option value="3">Réponse 4</option>
    </select>
   </div>
      ${difficultyEditorFields13()}

   <div class="dev-row">
    <button class="dev-action" id="editorSave"></button>
    <button class="dev-action danger" id="libraryRestore"></button>
   </div>
   <div id="editorStatus" class="vault-library-status"></div>
  `;

  const dataSection=panel.querySelector("#devData")?.closest(".dev-section");
  if(dataSection)panel.insertBefore(section,dataSection);
  else panel.appendChild(section);
   // Masquer l'ancien éditeur à variante unique
  [
   "editorVariant",
   "editorTitleFr",
   "editorTitleEn",
   "editorQuestionFr",
   "editorQuestionEn",
   "editorRuleFr",
   "editorRuleEn",
   "editorSeq0",
   "editorSeq1",
   "editorSeq2",
   "editorSeq3",
   "editorAnswer0",
   "editorAnswer1",
   "editorAnswer2",
   "editorAnswer3",
   "editorCorrect"
  ].forEach(id=>{
   const element=document.getElementById(id);
   if(element){
    const field=element.closest(".vault-library-field");
    if(field)field.style.display="none";
   }
  });
 

  document.getElementById("librarySelect").onchange=event=>{
   selectedId=event.target.value||null;
   fillEditor();
   updateLibraryUI()
  };
 document.getElementById("editorVariant").onchange=event=>{
 selectedVariant=event.target.value;
 fillEditor();
};

  document.getElementById("libraryNew").onclick=createNewChallenge;
  document.getElementById("libraryActivate").onclick=activateChallenge;
  document.getElementById("libraryDelete").onclick=deleteChallenge;
  document.getElementById("editorSave").onclick=saveEditor;
  document.getElementById("libraryRestore").onclick=restoreOriginal;
  document.getElementById("editorImage").addEventListener("input",updateImagePreview);

  fillEditor();
  updateLibraryLanguage();
  updateLibraryUI()
 }


 function createNewChallenge(){
  const id="challenge_"+Date.now();

  const question={
   fr:{
    q:"Nouvelle question",
    rule:"Écris ton indice ici.",
    prompt:"Sélectionnez votre réponse :",
    sequence:["1","2","3","4"],
    answers:["5","6","7","8"],
    correct:0
   },
   en:{
    q:"New question",
    rule:"Write your hint here.",
    prompt:"Select your answer:",
    sequence:["1","2","3","4"],
    answers:["5","6","7","8"],
    correct:0
   }
  };

  library.items.push({
   id,
   name:"Nouveau défi",
   titleFr:"Nouveau défi",
   titleEn:"New challenge",
   image:"",
   questions:{
    easy:clone(question),
    normal:clone(question),
    hard:clone(question)
   }
  });

  selectedId=id;
  selectedVariant="normal";

  saveLibrary();
  fillEditor();
  updateLibraryUI();
  updateLibraryLanguage();

  document.getElementById("editorStatus").textContent=
   text("Nouveau défi créé. Tu peux maintenant le modifier.","New challenge created. You can now edit it.")
 }

 function ensureChallengeVariants(item){
  if(!item.questions){
   const original=clone(item.question);
   item.questions={
    easy:clone(original),
    normal:clone(original),
    hard:clone(original)
   };
  }

  ["easy","normal","hard"].forEach(variant=>{
   if(!item.questions[variant]){
    item.questions[variant]=clone(item.questions.normal||item.question);
   }
  });

  return item.questions;
}
 
 
function fillEditor(){
 const item=selectedItem();
 if(!item)return;

 const variants=ensureChallengeVariants(item);

 document.getElementById("editorName").value=item.name||"";
 document.getElementById("editorTitleFr").value=item.titleFr||item.name||"";
 document.getElementById("editorTitleEn").value=item.titleEn||item.name||"";
 document.getElementById("editorImage").value=item.image||"";

 updateImagePreview();

 ["easy","normal","hard"].forEach(key=>{
  const q=variants[key];
    document.getElementById("editorTitleFr_"+key).value=
   item.titles?.[key]?.fr||item.titleFr||item.name||"";

  document.getElementById("editorTitleEn_"+key).value=
   item.titles?.[key]?.en||item.titleEn||item.name||"";

  document.getElementById("editorQuestionFr_"+key).value=q.fr.q||"";
  document.getElementById("editorQuestionEn_"+key).value=q.en.q||"";
  document.getElementById("editorRuleFr_"+key).value=q.fr.rule||"";
  document.getElementById("editorRuleEn_"+key).value=q.en.rule||"";

  q.fr.sequence.forEach((value,index)=>{
   document.getElementById("editorSeq"+index+"_"+key).value=value;
  });

  q.fr.answers.forEach((value,index)=>{
   document.getElementById("editorAnswer"+index+"_"+key).value=value;
  });

  document.getElementById("editorCorrect_"+key).value=String(q.fr.correct);
 });
}

function readEditor(){
 const value=id=>document.getElementById(id).value.trim();

 const name=value("editorName");
 const titleFr=value("editorTitleFr")||name;
 const titleEn=value("editorTitleEn")||name;
 const image=value("editorImage");

 const questions={};

 ["easy","normal","hard"].forEach(key=>{
  const sequence=[0,1,2,3].map(i=>value("editorSeq"+i+"_"+key));
  const answers=[0,1,2,3].map(i=>value("editorAnswer"+i+"_"+key));
  const correct=Number(value("editorCorrect_"+key));

  const question={
   fr:{
    q:value("editorQuestionFr_"+key),
    rule:value("editorRuleFr_"+key),
    prompt:"Sélectionnez votre réponse :",
    sequence:[...sequence],
    answers:[...answers],
    correct
   },
   en:{
    q:value("editorQuestionEn_"+key),
    rule:value("editorRuleEn_"+key),
    prompt:"Select your answer:",
    sequence:[...sequence],
    answers:[...answers],
    correct
   }
  };

  const fields=[
   question.fr.q,
   question.en.q,
   question.fr.rule,
   question.en.rule,
   ...sequence,
   ...answers
  ];

  if(fields.some(field=>!field)){
   throw new Error(
    text(
     "Tous les champs doivent être remplis pour les trois difficultés.",
     "All fields must be completed for all three difficulties."
    )
   );
  }

  if(correct<0||correct>3){
   throw new Error("Invalid answer.");
  }

  if(!window.vaultEditorTitles13){
 window.vaultEditorTitles13={};
}

window.vaultEditorTitles13[key]={
 fr:value("editorTitleFr_"+key),
 en:value("editorTitleEn_"+key)
};

if(!window.vaultEditorTitles13[key].fr||
   !window.vaultEditorTitles13[key].en){
 throw new Error("Tous les titres doivent être remplis.");
}
  
  questions[key]=question;
 });

 if(!name){
  throw new Error(text("Le nom du défi est obligatoire.","Challenge name is required."));
 }

 return {
  name,
  titleFr,
  titleEn,
  image,
  questions,
  titles:window.vaultEditorTitles13
 };
}

function saveEditor(){
 const item=selectedItem();

 if(!item){
  document.getElementById("editorStatus").textContent=
   text("Crée d'abord un défi.","Create a challenge first.");
  return;
 }

 try{
  const data=readEditor();
  const variants=ensureChallengeVariants(item);

  item.name=data.name;
  item.titleFr=data.titleFr;
  item.titleEn=data.titleEn;
  item.image=data.image;
  item.titles=data.titles;

item.titleFr=data.titles.normal.fr;
item.titleEn=data.titles.normal.en;

  ["easy","normal","hard"].forEach(key=>{
   variants[key]=data.questions[key];
  });

  saveLibrary();
  updateLibraryUI();

  document.getElementById("editorStatus").textContent=
   text(
    "Les trois difficultés ont été enregistrées !",
    "All three difficulties have been saved!"
   );

  if(library.activeId===item.id){
   renderChallenge();
  }

 }catch(error){
  document.getElementById("editorStatus").textContent=error.message;
 }
}


 function activateChallenge(){
  const item=selectedItem();
  if(!item){
   document.getElementById("editorStatus").textContent=text("Sélectionne un défi.","Select a challenge.");
   return
  }

  try{
   const data=readEditor();
   const variants=ensureChallengeVariants(item);

   item.name=data.name;
   item.titleFr=data.titleFr;
   item.titleEn=data.titleEn;
   item.image=data.image;
   variants[data.variant]=data.question;
   library.activeId=item.id;

   saveLibrary();
   selectedAnswer=null;
   document.getElementById("feedback").textContent="";
   document.getElementById("feedback").className="feedback";
   render();
   updateLibraryUI();

   document.getElementById("editorStatus").textContent=text("Défi activé dans le jeu.","Challenge activated in the game.")
  }catch(error){
   document.getElementById("editorStatus").textContent=error.message
  }
 }


 function deleteChallenge(){
  const item=selectedItem();
  if(!item)return;

  if(!confirm(text("Supprimer ce défi définitivement ?","Permanently delete this challenge?")))return;

  library.items=library.items.filter(entry=>entry.id!==item.id);
  if(library.activeId===item.id)library.activeId=null;
  selectedId=library.items[0]?.id||null;

  saveLibrary();
  fillEditor();
  updateLibraryUI();
  selectedAnswer=null;
  render();

  document.getElementById("editorStatus").textContent=text("Défi supprimé.","Challenge deleted.")
 }

 function restoreOriginal(){
  if(!confirm(text("Supprimer tous les défis personnalisés et réactiver le défi original ?","Delete all custom challenges and restore the original challenge?")))return;

  library={items:[],activeId:null};
  selectedId=null;
  localStorage.removeItem(LIBRARY_KEY);
  localStorage.removeItem(LEGACY_KEY);
  selectedAnswer=null;
  render();
  fillEditor();
  updateLibraryUI();

  document.getElementById("editorStatus").textContent=text("Défi original restauré.","Original challenge restored.")
 }

 function updateLibraryUI(){
  const select=document.getElementById("librarySelect");
  if(!select)return;

  select.innerHTML="";
  library.items.forEach(item=>{
   const option=document.createElement("option");
   option.value=item.id;
   option.textContent=(item.id===library.activeId?"✓ ":"")+item.name;
   select.appendChild(option)
  });

  select.value=selectedId||"";
  const active=activeItem();

  document.getElementById("libraryActiveInfo").textContent=active
   ?text("Défi actuellement actif : ","Currently active challenge: ")+active.name
   :text("Défi original actuellement actif.","Original challenge currently active.");

  document.getElementById("libraryActivate").disabled=!selectedId||selectedId===library.activeId;
  document.getElementById("libraryDelete").disabled=!selectedId;
  document.getElementById("editorSave").disabled=!selectedId
 }

 
function updateLibraryLanguage(){
  const labels={
   libraryHeading:["BIBLIOTHÈQUE DE DÉFIS","CHALLENGE LIBRARY"],
   librarySelectLabel:["CHOISIR UN DÉFI","SELECT A CHALLENGE"],
   libraryNew:["CRÉER UN DÉFI","CREATE CHALLENGE"],
   libraryActivate:["ACTIVER CE DÉFI","ACTIVATE CHALLENGE"],
   libraryDelete:["SUPPRIMER","DELETE"],
   editorHeading:["ÉDITEUR DE DÉFIS","CHALLENGE EDITOR"],
   editorNameLabel:["NOM DU DÉFI (INTERNE)","CHALLENGE NAME (INTERNAL)"],
   editorTitleFrLabel:["TITRE DU DÉFI — FRANÇAIS","CHALLENGE TITLE — FRENCH"],
   editorTitleEnLabel:["TITRE DU DÉFI — ANGLAIS","CHALLENGE TITLE — ENGLISH"],
   editorImageLabel:["IMAGE DU DÉFI","CHALLENGE IMAGE"],
   editorVariantLabel:["VARIANTE DE DIFFICULTÉ À MODIFIER","DIFFICULTY VARIANT TO EDIT"],
   editorQuestionFrLabel:["QUESTION EN FRANÇAIS","QUESTION IN FRENCH"],
   editorQuestionEnLabel:["QUESTION EN ANGLAIS","QUESTION IN ENGLISH"],
   editorRuleFrLabel:["INDICE EN FRANÇAIS","HINT IN FRENCH"],
   editorRuleEnLabel:["INDICE EN ANGLAIS","HINT IN ENGLISH"],
   editorSequenceLabel:["SÉQUENCE — 4 NOMBRES","SEQUENCE — 4 NUMBERS"],
   editorAnswersLabel:["LES 4 RÉPONSES","THE 4 ANSWERS"],
   editorCorrectLabel:["NUMÉRO DE LA BONNE RÉPONSE","CORRECT ANSWER NUMBER"],
   editorSave:["ENREGISTRER LES MODIFICATIONS","SAVE CHANGES"],
   libraryRestore:["RESTAURER LE DÉFI ORIGINAL","RESTORE ORIGINAL CHALLENGE"]
  };

  Object.entries(labels).forEach(([id,values])=>{
   const element=document.getElementById(id);
   if(element)element.textContent=values[language==="fr"?0:1]
  });

  const variant=document.getElementById("editorVariant");
  if(variant){
   variant.options[0].textContent=text("Facile","Easy");
   variant.options[1].textContent=text("Normal","Normal");
   variant.options[2].textContent=text("Difficile","Hard");
  }

  const correct=document.getElementById("editorCorrect");
  if(correct){
   [...correct.options].forEach((option,index)=>{
    option.textContent=text("Réponse "+(index+1),"Answer "+(index+1))
   })
  }

  updateLibraryUI()
}


 // Affichage du défi actif : titre, image, puis question.
 renderChallenge=function(){
 const done=state.completedDays.includes(todayKey());
createVaultDifficultyUI13();
updateVaultDifficultyUI13();
const q=window.activeQuestion()[language];
updateVaultDifficultyUI13();
const item=activeItem();

  const questionText=document.getElementById("questionText");
  const parent=questionText.parentElement;

  let titleElement=document.getElementById("vaultChallengeTitle");
  if(!titleElement){
   titleElement=document.createElement("div");
   titleElement.id="vaultChallengeTitle";
   titleElement.className="vault-challenge-title";
   parent.insertBefore(titleElement,questionText)
  }

  let imageElement=document.getElementById("vaultChallengeImage");
  if(!imageElement){
   imageElement=document.createElement("img");
   imageElement.id="vaultChallengeImage";
   imageElement.className="vault-challenge-image";
   imageElement.alt="";
   parent.insertBefore(imageElement,questionText)
  }

  const difficulty=getVaultDifficulty13();

const title=item
 ?(
   item.titles?.[difficulty]?.[language]
   ||(language==="fr"?(item.titleFr||item.name):(item.titleEn||item.name))
  )
 :"";

  if(title){
   titleElement.textContent="⌘ "+title+" ⌘";
   titleElement.style.display="block"
  }else{
   titleElement.style.display="none"
  }

  const imagePath=item?.image?getImagePath(item.image):"";

  if(imagePath){
   imageElement.onerror=()=>{imageElement.style.display="none"};
   imageElement.onload=()=>{imageElement.style.display="block"};
   imageElement.src=imagePath;
  }else{
   imageElement.removeAttribute("src");
   imageElement.style.display="none"
  }

  questionText.textContent=q.q;
  document.getElementById("sequenceRule").textContent=q.rule;
  document.getElementById("answerPrompt").textContent=q.prompt;

  const sequence=document.getElementById("numberSequence");
  sequence.innerHTML="";

  q.sequence.forEach(number=>{
   const span=document.createElement("span");
   span.textContent=number;
   sequence.appendChild(span);

   const arrow=document.createElement("i");
   arrow.textContent="→";
   sequence.appendChild(arrow)
  });

  const questionMark=document.createElement("strong");
  questionMark.textContent="?";
  sequence.appendChild(questionMark);

  const grid=document.getElementById("answerGrid");
  grid.innerHTML="";

  q.answers.forEach((answer,index)=>{
   const button=document.createElement("button");
   button.className="answer-option"+(selectedAnswer===index?" selected":"");
   button.textContent=answer;
   button.disabled=done;
   button.addEventListener("click",()=>{
    selectedAnswer=index;
    renderChallenge()
   });
   grid.appendChild(button)
  });

  document.getElementById("submitAnswer").disabled=done;
  document.getElementById("submitAnswer").style.opacity=done?".5":"1";

 document.getElementById("challengeFoot").textContent=done
 ?t("challengeDone")
 :getVaultDifficultyReward13()+" XP · "+(language==="fr"?"Une seule validation par jour":"One completion per day");

  const feedback=document.getElementById("feedback");
  if(done){
   feedback.textContent=t("alreadyDone");
   feedback.className="feedback"
  }else if(!feedback.classList.contains("error")){
   feedback.textContent="";
   feedback.className="feedback"
  }
 };

 // Validation du défi actif.
 completeChallenge=function(){
  console.log("TEST VALIDATION", selectedAnswer, activeQuestion()[language].correct);
  if(state.completedDays.includes(todayKey())){
   showToast(t("alreadyDone"));
   return
  }

  if(selectedAnswer===null){
   showToast(t("choose"));
   return
  }

  if(selectedAnswer!==window.activeQuestion()[language].correct){
   const feedback=document.getElementById("feedback");
   feedback.textContent=t("wrong");
   feedback.className="feedback error";
   return
  }

  const oldLevel=level();
  const earnedXP=getVaultDifficultyReward13();

  state.xp+=earnedXP;
  state.completedDays.push(todayKey());

  ARTIFACTS.forEach(artifact=>{
   if(state.xp>=artifact.xp&&!state.unlocked.includes(artifact.id)){
    state.unlocked.push(artifact.id)
   }
  });

  saveState();
  selectedAnswer=null;
  render();
  showToast(
   level()>oldLevel
    ?t("levelUp")
    :text("Bravo ! +"+earnedXP+" XP","Well done! +"+earnedXP+" XP")
  )
 };
 addLibraryStyles();
 createLibraryUI();
  })();

/* =========================================
   VAULT — PLAYER PROFILE 0.5
========================================= */

(()=>{
 const STYLE_ID="vaultPlayerProfileStyles";
 const CARD_ID="vaultPlayerProfile";

 function addProfileStyles(){
  if(document.getElementById(STYLE_ID))return;

  const style=document.createElement("style");
  style.id=STYLE_ID;
  style.textContent=`
   #vaultPlayerProfile{
    background:linear-gradient(135deg,#171c2b,#24203b);
    border:1px solid #6654a8;
    border-radius:16px;
    padding:22px;
    margin-bottom:22px;
   }
   .vp-identity{
    display:flex;
    align-items:center;
    gap:16px;
    margin-bottom:22px;
   }
   .vp-avatar{
    width:65px;
    height:65px;
    flex-shrink:0;
    display:flex;
    align-items:center;
    justify-content:center;
    font-size:32px;
    background:#30264f;
    border:1px solid #806acb;
    border-radius:15px;
   }
   .vp-name{
    font-size:20px;
    font-weight:800;
    color:#fff;
    margin-bottom:5px;
   }
   .vp-rank{
    font-size:10px;
    letter-spacing:2px;
    color:#b7a5ff;
   }
   .vp-edit{
    display:grid;
    grid-template-columns:1fr 110px;
    gap:9px;
    margin-bottom:20px;
   }
   .vp-edit input,.vp-edit select{
    min-width:0;
    padding:11px;
    border-radius:7px;
    border:1px solid #3a4660;
    background:#0c1220;
    color:white;
   }
   .vp-save{
    grid-column:1/-1;
    padding:11px;
    border-radius:7px;
    border:1px solid #6654a8;
    background:#30264f;
    color:white;
    font-weight:800;
    cursor:pointer;
   }
   .vp-stats{
    display:grid;
    grid-template-columns:repeat(3,1fr);
    gap:9px;
   }
   .vp-stat{
    background:#0c1220;
    border:1px solid #30394e;
    border-radius:10px;
    padding:13px 8px;
    text-align:center;
   }
   .vp-stat strong{
    display:block;
    font-size:21px;
    color:#b7a5ff;
    margin-bottom:5px;
   }
   .vp-stat span{
    font-size:9px;
    letter-spacing:1px;
    color:#aebbd2;
   }
   @media(max-width:450px){
    .vp-stats{grid-template-columns:1fr 1fr}
   }
  `;
  document.head.appendChild(style);
 }

 function createProfile(){
  const view=document.getElementById("profileView");
  if(!view||document.getElementById(CARD_ID))return;

  const card=document.createElement("section");
  card.id=CARD_ID;

  card.innerHTML=`
   <div class="vp-identity">
    <div class="vp-avatar" id="vpAvatar"></div>
    <div>
     <div class="vp-name" id="vpName"></div>
     <div class="vp-rank" id="vpRank"></div>
    </div>
   </div>

   <div class="vp-edit">
    <input id="vpNameInput" maxlength="24">
    <select id="vpAvatarInput">
     <option value="🗝️">🗝️</option>
     <option value="🏛️">🏛️</option>
     <option value="🧭">🧭</option>
     <option value="🔮">🔮</option>
     <option value="👑">👑</option>
     <option value="⚔️">⚔️</option>
     <option value="🌙">🌙</option>
     <option value="🐉">🐉</option>
     <option value="📜">📜</option>
     <option value="💎">💎</option>
    </select>
    <button class="vp-save" id="vpSave"></button>
   </div>

   <div class="vp-stats">
    <div class="vp-stat">
     <strong id="vpXP">0</strong>
     <span id="vpXPLabel"></span>
    </div>
    <div class="vp-stat">
     <strong id="vpChallenges">0</strong>
     <span id="vpChallengeLabel"></span>
    </div>
    <div class="vp-stat">
     <strong id="vpArtifacts">0/10</strong>
     <span id="vpArtifactLabel"></span>
    </div>
   </div>
  `;

  view.prepend(card);

 
  document.getElementById("vpSave").onclick=()=>{
   const name=document.getElementById("vpNameInput").value.trim();

   if(!name){
    showToast(language==="fr"?"Choisis un pseudonyme.":"Choose a username.");
    return;
   }

   // Préserver les données du système de titres
   try{
    const saved=JSON.parse(localStorage.getItem("vault_mvp_01"))||{};

    if(saved.selectedVaultTitle){
     state.selectedVaultTitle=saved.selectedVaultTitle;
    }

    if(saved.vaultTitles){
     state.vaultTitles=saved.vaultTitles;
    }
   }catch(error){}

   state.profileName=name.slice(0,24);
   state.avatar=document.getElementById("vpAvatarInput").value;

   saveState();
   render();

   showToast(language==="fr"?"Profil enregistré.":"Profile saved.");
  };

 }

function updateProfile(){
  if(!document.getElementById(CARD_ID))return;

  const name=state.profileName||"Archiviste";
  const avatar=state.avatar||"🗝️";

  let selectedTitleId="archivist";

  try{
   const saved=JSON.parse(localStorage.getItem("vault_mvp_01"));
   selectedTitleId=saved?.selectedVaultTitle||"archivist";
  }catch(error){}

  const titleNames={
   archivist:{fr:"ARCHIVISTE",en:"ARCHIVIST"},
   explorer:{fr:"EXPLORATEUR",en:"EXPLORER"},
   regular:{fr:"HABITUÉ",en:"REGULAR"},
   veteran:{fr:"VÉTÉRAN",en:"VETERAN"},
   collector:{fr:"COLLECTIONNEUR",en:"COLLECTOR"},
   master:{fr:"ARCHIVISTE SUPRÊME",en:"GRAND ARCHIVIST"},
   experienced:{fr:"ÉRUDIT",en:"SCHOLAR"},
   guardian:{fr:"GARDIEN DES RELIQUES",en:"RELIC GUARDIAN"}
  };

  const lang=language==="fr"?"fr":"en";
  const title=titleNames[selectedTitleId]||titleNames.archivist;

  document.getElementById("vpAvatar").textContent=avatar;
  document.getElementById("vpName").textContent=name;
  document.getElementById("vpRank").textContent=
   `${title[lang]} · ${lang==="fr"?"SAISON 01":"SEASON 01"}`;

  document.getElementById("vpNameInput").value=name;
  document.getElementById("vpAvatarInput").value=avatar;

  document.getElementById("vpSave").textContent=
   lang==="fr"?"ENREGISTRER LE PROFIL":"SAVE PROFILE";

  document.getElementById("vpXP").textContent=state.xp;
  document.getElementById("vpChallenges").textContent=state.completedDays.length;
  document.getElementById("vpArtifacts").textContent=
   state.unlocked.length+"/10";

  document.getElementById("vpXPLabel").textContent=
   lang==="fr"?"XP TOTAL":"TOTAL XP";

  document.getElementById("vpChallengeLabel").textContent=
   lang==="fr"?"DÉFIS TERMINÉS":"CHALLENGES";

  document.getElementById("vpArtifactLabel").textContent=
   lang==="fr"?"ARTEFACTS":"ARTIFACTS";
}

 addProfileStyles();
 createProfile();

 const previousRender=render;

 render=function(){
  previousRender();
  updateProfile();
 };

 render();
})();


/* ==========================================
   VAULT — ACHIEVEMENTS 0.6
========================================== */

(function () {
  const STORAGE_KEY = "vault_mvp_01";

  const TROPHIES = [
    {
      id: "first_day",
      icon: "🌱",
      name: { fr: "Premier pas", en: "First Steps" },
      desc: { fr: "Terminer ton premier défi.", en: "Complete your first challenge." },
      goal: 1,
      getValue: s => (s.completedDays || []).length
    },
    {
      id: "three_days",
      icon: "🔥",
      name: { fr: "En route", en: "Getting Started" },
      desc: { fr: "Terminer 3 défis.", en: "Complete 3 challenges." },
      goal: 3,
      getValue: s => (s.completedDays || []).length
    },
    {
      id: "seven_days",
      icon: "📅",
      name: { fr: "Une semaine", en: "One Week" },
      desc: { fr: "Terminer 7 défis.", en: "Complete 7 challenges." },
      goal: 7,
      getValue: s => (s.completedDays || []).length
    },
    {
      id: "fourteen_days",
      icon: "🏅",
      name: { fr: "Habitué", en: "Regular" },
      desc: { fr: "Terminer 14 défis.", en: "Complete 14 challenges." },
      goal: 14,
      getValue: s => (s.completedDays || []).length
    },
    {
      id: "thirty_days",
      icon: "👑",
      name: { fr: "Discipline", en: "Dedicated" },
      desc: { fr: "Terminer 30 défis.", en: "Complete 30 challenges." },
      goal: 30,
      getValue: s => (s.completedDays || []).length
    },
    {
      id: "xp_100",
      icon: "✨",
      name: { fr: "Étincelle", en: "Spark" },
      desc: { fr: "Atteindre 100 XP.", en: "Reach 100 XP." },
      goal: 100,
      getValue: s => s.xp || 0
    },
    {
      id: "xp_500",
      icon: "💎",
      name: { fr: "Expérimenté", en: "Experienced" },
      desc: { fr: "Atteindre 500 XP.", en: "Reach 500 XP." },
      goal: 500,
      getValue: s => s.xp || 0
    },
    {
      id: "xp_1000",
      icon: "🌟",
      name: { fr: "Maître de l'Archive", en: "Master of the Archive" },
      desc: { fr: "Atteindre 1 000 XP.", en: "Reach 1,000 XP." },
      goal: 1000,
      getValue: s => s.xp || 0
    },
    {
      id: "five_artifacts",
      icon: "🗝️",
      name: { fr: "Collectionneur", en: "Collector" },
      desc: { fr: "Débloquer 5 artefacts.", en: "Unlock 5 artifacts." },
      goal: 5,
      getValue: s => (s.unlocked || []).length
    },
    {
      id: "all_artifacts",
      icon: "🏛️",
      name: { fr: "Archiviste suprême", en: "Grand Archivist" },
      desc: { fr: "Débloquer les 10 artefacts.", en: "Unlock all 10 artifacts." },
      goal: 10,
      getValue: s => (s.unlocked || []).length
    },
    {
      id: "xp_2000",
      icon: "🌌",
      name: { fr: "Légende de VAULT", en: "VAULT Legend" },
      desc: { fr: "Atteindre 2 000 XP.", en: "Reach 2,000 XP." },
      goal: 2000,
      getValue: s => s.xp || 0
    }
  ];

  function readState() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || null;
    } catch (e) {
      return null;
    }
  }

  function saveAchievements(state, unlocked) {
    state.achievements = unlocked;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function syncAchievements() {
    const state = readState();
    const profile = document.getElementById("profileView");

    if (!state || !profile) return;

    if (!Array.isArray(state.achievements)) {
      state.achievements = [];
    }

    const lang = state.language === "fr" ? "fr" : "en";
    let changed = false;

    TROPHIES.forEach(trophy => {
      const value = trophy.getValue(state);

      if (value >= trophy.goal &&
          !state.achievements.includes(trophy.id)) {
        state.achievements.push(trophy.id);
        changed = true;
      }
    });

    if (changed) {
      saveAchievements(state, state.achievements);
    }

    const unlockedCount = state.achievements.length;

    const cards = TROPHIES.map(trophy => {
      const value = trophy.getValue(state);
      const unlocked = state.achievements.includes(trophy.id);
      const progress = Math.min(100, Math.round((value / trophy.goal) * 100));

      return `
        <div style="
          display:flex;
          align-items:center;
          gap:12px;
          padding:13px;
          border:1px solid ${unlocked ? '#8065c9' : 'rgba(255,255,255,.10)'};
          border-radius:12px;
          background:${unlocked ? 'rgba(128,101,201,.13)' : 'rgba(255,255,255,.025)'};
          opacity:${unlocked ? '1' : '.65'};
        ">
          <div style="
            font-size:27px;
            width:42px;
            text-align:center;
            filter:${unlocked ? 'none' : 'grayscale(1)'};
          ">${trophy.icon}</div>

          <div style="flex:1;min-width:0;">
            <div style="font-weight:700;font-size:13px;">
              ${trophy.name[lang]}
              ${unlocked ? ' ✓' : ''}
            </div>

            <div style="font-size:11px;opacity:.7;margin-top:3px;">
              ${trophy.desc[lang]}
            </div>

            <div style="
              height:4px;
              background:rgba(255,255,255,.12);
              border-radius:5px;
              margin-top:8px;
              overflow:hidden;
            ">
              <div style="
                height:100%;
                width:${progress}%;
                background:#9b80e8;
                border-radius:5px;
              "></div>
            </div>

            <div style="font-size:10px;opacity:.55;margin-top:4px;">
              ${Math.min(value, trophy.goal)} / ${trophy.goal}
            </div>
          </div>
        </div>
      `;
    }).join("");

    const html = `
<div style="margin-top:22px;" id="vaultAchievements06" data-profile-panel="achievements">        <div style="
          display:flex;
          align-items:center;
          justify-content:space-between;
          margin-bottom:13px;
          gap:10px;
        ">
          <div>
            <div style="font-size:17px;font-weight:800;">
              🏆 ${lang === "fr" ? "Succès & trophées" : "Achievements"}
            </div>
            <div style="font-size:11px;opacity:.6;margin-top:3px;">
              ${lang === "fr" ? "Ta progression personnelle" : "Your personal progress"}
            </div>
          </div>

          <div style="
            font-size:12px;
            font-weight:700;
            padding:7px 11px;
            border-radius:20px;
            background:rgba(128,101,201,.2);
          ">
            ${unlockedCount} / ${TROPHIES.length}
          </div>
        </div>

        <div style="
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(220px,1fr));
          gap:9px;
        ">
          ${cards}
        </div>
      </div>
    `;

   const mount = document.getElementById("vaultProfileCategoryContent");

if (!mount) return;

let container = document.getElementById("vaultAchievements06");

if (!container) {
  mount.insertAdjacentHTML("beforeend", html);
} else if (container.outerHTML !== html) {
  container.outerHTML = html;
}

const updatedContainer = document.getElementById("vaultAchievements06");

if (updatedContainer) {
  updatedContainer.hidden =
    document.getElementById("vaultProfileCategoryPanel")
      ?.dataset.activeCategory !== "achievements";
}
  }

  // Observe les changements de l'application
  // pour actualiser les trophées automatiquement.
  let scheduled = false;

  const observer = new MutationObserver(() => {
    if (scheduled) return;
    scheduled = true;

    requestAnimationFrame(() => {
      scheduled = false;
      syncAchievements();
    });
  });

  function start() {
    syncAchievements();

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }

})();


/* ==========================================
   VAULT — SEASON 0.7
   Season 1: The Forgotten Relics
========================================== */

(function () {
  const STORAGE_KEY = "vault_mvp_01";
  const SEASON_DURATION = 30 * 24 * 60 * 60 * 1000;

  const RELICS = [
    { id: "medal", icon: "🏵️", goal: 1,
      fr: "Médaille oubliée", en: "Forgotten Medal" },
    { id: "crystal", icon: "💠", goal: 3,
      fr: "Cristal du crépuscule", en: "Twilight Crystal" },
    { id: "key", icon: "🗝️", goal: 5,
      fr: "Clé des anciens", en: "Key of the Ancients" },
    { id: "compass", icon: "🧭", goal: 7,
      fr: "Boussole perdue", en: "Lost Compass" },
    { id: "crown", icon: "👑", goal: 10,
      fr: "Couronne oubliée", en: "Forgotten Crown" }
  ];

  function getState() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY));
    } catch (e) {
      return null;
    }
  }

  function saveState(s) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
  }

  function initializeSeason(s) {
    if (!s.season07) {
      const now = Date.now();

      s.season07 = {
        start: now,
        progress: 0,
        lastCompletedCount: (s.completedDays || []).length,
        relics: []
      };

      saveState(s);
    }

    if (!Array.isArray(s.season07.relics)) {
      s.season07.relics = [];
    }

    return s.season07;
  }

  function updateSeason() {
    const s = getState();
    const profile = document.getElementById("profileView");

    if (!s || !profile) return;

    const season = initializeSeason(s);
    const completed = (s.completedDays || []).length;

    // Détecte les nouveaux défis terminés
    if (completed > season.lastCompletedCount) {
      season.progress += completed - season.lastCompletedCount;
    }

    season.lastCompletedCount = completed;

    // Débloque les reliques automatiquement
    RELICS.forEach(relic => {
      if (
        season.progress >= relic.goal &&
        !season.relics.includes(relic.id)
      ) {
        season.relics.push(relic.id);
      }
    });

    saveState(s);

    const lang = s.language === "fr" ? "fr" : "en";
    const elapsed = Date.now() - season.start;
    const remaining = Math.max(
      0,
      Math.ceil((SEASON_DURATION - elapsed) / 86400000)
    );

    const active = elapsed < SEASON_DURATION;
    const unlocked = season.relics.length;

    const relicCards = RELICS.map(relic => {
      const obtained = season.relics.includes(relic.id);
      const progress = Math.min(
        100,
        Math.round((season.progress / relic.goal) * 100)
      );

      return `
        <div style="
          border:1px solid ${obtained ? '#a184dc' : 'rgba(255,255,255,.1)'};
          border-radius:12px;
          padding:12px;
          text-align:center;
          background:${obtained ? 'rgba(128,101,201,.15)' : 'rgba(255,255,255,.025)'};
          opacity:${obtained ? '1' : '.65'};
        ">
          <div style="
            font-size:30px;
            filter:${obtained ? 'none' : 'grayscale(1)'};
          ">${relic.icon}</div>

          <div style="font-size:12px;font-weight:700;margin-top:7px;">
            ${relic[lang]}
          </div>

          <div style="font-size:10px;opacity:.65;margin-top:5px;">
            ${obtained
              ? (lang === "fr" ? "Obtenue ✓" : "Obtained ✓")
              : `${Math.min(season.progress, relic.goal)} / ${relic.goal}`}
          </div>

          <div style="
            height:4px;
            background:rgba(255,255,255,.12);
            border-radius:5px;
            margin-top:9px;
            overflow:hidden;
          ">
            <div style="
              height:100%;
              width:${progress}%;
              background:#a184dc;
            "></div>
          </div>
        </div>
      `;
    }).join("");

    const html = `
      <div id="vaultSeason07" style="margin-top:25px;">

        <div style="
          border:1px solid rgba(161,132,220,.4);
          border-radius:15px;
          padding:16px;
          background:linear-gradient(135deg,rgba(91,65,145,.2),rgba(20,20,35,.3));
        ">

          <div style="
            display:flex;
            justify-content:space-between;
            align-items:center;
            gap:10px;
          ">
            <div>
              <div style="font-size:17px;font-weight:800;">
                🏺 ${lang === "fr" ? "Les Reliques oubliées" : "The Forgotten Relics"}
              </div>

              <div style="font-size:11px;opacity:.65;margin-top:4px;">
                ${lang === "fr" ? "SAISON 01 · COLLECTION EXCLUSIVE" : "SEASON 01 · EXCLUSIVE COLLECTION"}
              </div>
            </div>

            <div style="
              font-size:12px;
              font-weight:700;
              white-space:nowrap;
              padding:7px 10px;
              border-radius:20px;
              background:rgba(161,132,220,.2);
            ">
              ${unlocked} / 5
            </div>
          </div>

          <div style="font-size:12px;margin-top:16px;opacity:.8;">
            ${active
              ? (lang === "fr"
                ? `⏳ ${remaining} jour${remaining > 1 ? "s" : ""} restant${remaining > 1 ? "s" : ""}`
                : `⏳ ${remaining} day${remaining > 1 ? "s" : ""} remaining`)
              : (lang === "fr" ? "Saison terminée" : "Season ended")}
          </div>

          <div style="
            height:7px;
            border-radius:10px;
            background:rgba(255,255,255,.12);
            overflow:hidden;
            margin-top:9px;
          ">
            <div style="
              height:100%;
              width:${Math.min(100, season.progress / 10 * 100)}%;
              background:#a184dc;
            "></div>
          </div>

          <div style="font-size:11px;opacity:.65;margin-top:6px;">
            ${lang === "fr"
              ? `${Math.min(season.progress, 10)} / 10 défis saisonniers`
              : `${Math.min(season.progress, 10)} / 10 seasonal challenges`}
          </div>

          <div style="
            display:grid;
            grid-template-columns:repeat(auto-fit,minmax(105px,1fr));
            gap:9px;
            margin-top:16px;
          ">
            ${relicCards}
          </div>

          <div style="
            font-size:11px;
            opacity:.6;
            text-align:center;
            margin-top:14px;
          ">
            ${lang === "fr"
              ? "Les reliques obtenues restent dans ta collection après la saison."
              : "Obtained relics remain in your collection after the season."}
          </div>

        </div>
      </div>
    `;

    const existing = document.getElementById("vaultSeason07");

    if (!existing) {
      profile.insertAdjacentHTML("beforeend", html);
    } else if (existing.outerHTML !== html) {
      existing.outerHTML = html;
    }
  }

  let scheduled = false;

  const observer = new MutationObserver(() => {
    if (scheduled) return;

    scheduled = true;

    requestAnimationFrame(() => {
      scheduled = false;
      updateSeason();
    });
  });

  function start() {
    updateSeason();

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }

})();



/* ==========================================
   VAULT — PLAYER TITLES 0.8.2
   Fixed stable title selector
========================================== */

(function () {
  const STORAGE_KEY = "vault_mvp_01";

  const TITLES = [
    {
      id: "explorer", icon: "🧭",
      fr: "Explorateur", en: "Explorer",
      descFr: "Terminer ton premier défi.",
      descEn: "Complete your first challenge.",
      goal: 1,
      value: s => (s.completedDays || []).length
    },
    {
      id: "regular", icon: "🔥",
      fr: "Habitué", en: "Regular",
      descFr: "Terminer 5 défis.",
      descEn: "Complete 5 challenges.",
      goal: 5,
      value: s => (s.completedDays || []).length
    },
    {
      id: "veteran", icon: "⚔️",
      fr: "Vétéran", en: "Veteran",
      descFr: "Terminer 10 défis.",
      descEn: "Complete 10 challenges.",
      goal: 10,
      value: s => (s.completedDays || []).length
    },
    {
      id: "collector", icon: "🗝️",
      fr: "Collectionneur", en: "Collector",
      descFr: "Débloquer 5 artefacts.",
      descEn: "Unlock 5 artifacts.",
      goal: 5,
      value: s => (s.unlocked || []).length
    },
    {
      id: "master", icon: "🏛️",
      fr: "Archiviste suprême", en: "Grand Archivist",
      descFr: "Débloquer les 10 artefacts.",
      descEn: "Unlock all 10 artifacts.",
      goal: 10,
      value: s => (s.unlocked || []).length
    },
    {
      id: "experienced", icon: "💎",
      fr: "Érudit", en: "Scholar",
      descFr: "Atteindre 500 XP.",
      descEn: "Reach 500 XP.",
      goal: 500,
      value: s => s.xp || 0
    },
    {
      id: "guardian", icon: "👑",
      fr: "Gardien des reliques", en: "Relic Guardian",
      descFr: "Obtenir les 5 reliques de la saison 1.",
      descEn: "Collect all 5 Season 1 relics.",
      goal: 5,
      value: s => (s.season07?.relics || []).length
    }
  ];

  const DEFAULT_TITLE = {
    id: "archivist",
    icon: "📜",
    fr: "Archiviste",
    en: "Archivist"
  };

  function readState() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || null;
    } catch (e) {
      return null;
    }
  }

  function saveState(s) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
  }

  function getTitle(id) {
    return id === "archivist"
      ? DEFAULT_TITLE
      : TITLES.find(t => t.id === id) || DEFAULT_TITLE;
  }

  function createStreakPanel14(profile){
 if(document.getElementById("vaultStreak14"))return;

 profile.insertAdjacentHTML("beforeend",`
  <div id="vaultStreak14" style="
   margin-top:20px;
   padding:16px;
   border:1px solid rgba(245,158,11,.35);
   border-radius:15px;
   background:rgba(245,158,11,.07);
  ">
   <div style="font-size:16px;font-weight:800;">
    🔥 <span id="vaultStreakTitle14"></span>
   </div>

   <div id="vaultStreakCount14" style="
    font-size:30px;font-weight:900;
    color:#f59e0b;margin-top:12px;
   "></div>

   <div id="vaultStreakNext14" style="
    font-size:11px;opacity:.7;margin-top:5px;
   "></div>

   <div style="
    height:7px;background:rgba(255,255,255,.1);
    border-radius:10px;overflow:hidden;margin-top:12px;
   ">
    <div id="vaultStreakProgress14" style="
     height:100%;width:0%;
     background:#f59e0b;border-radius:10px;
    "></div>
   </div>
  </div>
 `);
}
  
  function createPanel(profile) {
    if (document.getElementById("vaultTitles082")) return;

    profile.insertAdjacentHTML("beforeend", `
      <div id="vaultTitles082" style="margin-top:24px;">
        <div style="
          border:1px solid rgba(161,132,220,.35);
          border-radius:15px;
          padding:15px;
          background:rgba(91,65,145,.10);
        ">
          <div style="font-size:17px;font-weight:800;">
            🎖️ <span id="vaultTitlesHeading082"></span>
          </div>

          <div id="vaultTitlesDescription082"
            style="font-size:11px;opacity:.65;margin-top:4px;">
          </div>

          <div style="
            text-align:center;
            padding:17px 10px;
            margin-top:12px;
            border-radius:12px;
            background:rgba(128,101,201,.14);
          ">
            <div id="vaultEquippedIcon082" style="font-size:30px;"></div>
            <div id="vaultEquippedName082"
              style="font-size:16px;font-weight:800;margin-top:5px;">
            </div>
            <div id="vaultEquippedLabel082"
              style="font-size:10px;opacity:.6;margin-top:4px;">
            </div>
          </div>

          <div id="vaultChooseLabel082"
            style="font-size:12px;font-weight:700;margin-top:15px;">
          </div>

          <select id="vaultTitleSelect082" style="
            width:100%;
            padding:11px;
            margin-top:7px;
            border-radius:9px;
            border:1px solid rgba(161,132,220,.4);
            background:#211c30;
            color:white;
            font-size:13px;
          "></select>

          <div style="font-size:11px;font-weight:700;margin-top:19px;">
            <span id="vaultCollectionLabel082"></span>
            <span id="vaultCollectionCount082"
              style="opacity:.6;"></span>
          </div>

          <div id="vaultTitleCards082" style="
            display:grid;
            grid-template-columns:repeat(auto-fit,minmax(190px,1fr));
            gap:8px;
            margin-top:10px;
          "></div>
        </div>
      </div>
    `);

    const select = document.getElementById("vaultTitleSelect082");

    select.addEventListener("change", function () {
      const latest = readState();
      if (!latest) return;

      const choice = this.value;
      const allowed = [
        DEFAULT_TITLE.id,
        ...(latest.vaultTitles || [])
      ];

      if (!allowed.includes(choice)) return;

    latest.selectedVaultTitle = choice;
saveState(latest);

updateTitles();
render();
    });
  }

  function updateTitles() {
    const profile = document.getElementById("profileView");
    const s = readState();

    if (!profile || !s) return;

    if (!Array.isArray(s.vaultTitles)) {
      s.vaultTitles = [];
    }

    let changed = false;

    TITLES.forEach(title => {
      if (
        title.value(s) >= title.goal &&
        !s.vaultTitles.includes(title.id)
      ) {
        s.vaultTitles.push(title.id);
        changed = true;
      }
    });

    if (!s.selectedVaultTitle) {
      s.selectedVaultTitle = DEFAULT_TITLE.id;
      changed = true;
    }

    const available = [
      DEFAULT_TITLE.id,
      ...s.vaultTitles
    ];

    if (!available.includes(s.selectedVaultTitle)) {
      s.selectedVaultTitle = DEFAULT_TITLE.id;
      changed = true;
    }

    if (changed) saveState(s);

    const lang = s.language === "fr" ? "fr" : "en";
    const selected = getTitle(s.selectedVaultTitle);

    createPanel(profile);

    // Textes du profil
    document.getElementById("vaultTitlesHeading082").textContent =
      lang === "fr" ? "Titres de joueur" : "Player Titles";

    document.getElementById("vaultTitlesDescription082").textContent =
      lang === "fr"
        ? "Débloque des titres et choisis celui qui te représente."
        : "Unlock titles and choose the one that represents you.";

    document.getElementById("vaultEquippedIcon082").textContent =
      selected.icon;

    document.getElementById("vaultEquippedName082").textContent =
      selected[lang];

    document.getElementById("vaultEquippedLabel082").textContent =
      lang === "fr" ? "TITRE ÉQUIPÉ" : "EQUIPPED TITLE";

    document.getElementById("vaultChooseLabel082").textContent =
      lang === "fr" ? "Choisir mon titre" : "Choose my title";

    document.getElementById("vaultCollectionLabel082").textContent =
      lang === "fr" ? "Collection de titres " : "Title Collection ";

    document.getElementById("vaultCollectionCount082").textContent =
      `(${s.vaultTitles.length + 1} / ${TITLES.length + 1})`;

    // Menu : ne jamais le remplacer pendant son utilisation
    const select = document.getElementById("vaultTitleSelect082");

    if (document.activeElement !== select) {
      const options = [
        DEFAULT_TITLE,
        ...TITLES.filter(t => s.vaultTitles.includes(t.id))
      ].map(title => `
        <option value="${title.id}">
          ${title.icon} ${title[lang]}
        </option>
      `).join("");

      if (select.innerHTML !== options) {
        select.innerHTML = options;
      }

      select.value = s.selectedVaultTitle;
    }

    // Collection des titres
    const cards = `
      <div style="
        display:flex;align-items:center;gap:10px;padding:10px;
        border:1px solid #8065c9;border-radius:11px;
        background:rgba(128,101,201,.13);
      ">
        <div style="font-size:25px;">📜</div>
        <div style="font-size:12px;font-weight:700;">
          ${DEFAULT_TITLE[lang]} ✓
          <div style="font-size:10px;opacity:.6;font-weight:400;">
            ${lang === "fr" ? "Titre de départ" : "Starting title"}
          </div>
        </div>
      </div>
      ${TITLES.map(title => {
        const unlocked = s.vaultTitles.includes(title.id);
        const value = title.value(s);
        const progress = Math.min(
          100,
          Math.round(value / title.goal * 100)
        );

        return `
          <div style="
            display:flex;align-items:center;gap:10px;padding:10px;
            border:1px solid ${unlocked ? '#8065c9' : 'rgba(255,255,255,.1)'};
            border-radius:11px;
            background:${unlocked ? 'rgba(128,101,201,.13)' : 'rgba(255,255,255,.025)'};
            opacity:${unlocked ? '1' : '.65'};
          ">
            <div style="
              font-size:25px;
              filter:${unlocked ? 'none' : 'grayscale(1)'};
            ">${title.icon}</div>

            <div style="flex:1;min-width:0;">
              <div style="font-size:12px;font-weight:700;">
                ${title[lang]} ${unlocked ? "✓" : ""}
              </div>
              <div style="font-size:10px;opacity:.65;margin-top:3px;">
                ${lang === "fr" ? title.descFr : title.descEn}
              </div>

              ${!unlocked ? `
                <div style="
                  height:4px;background:rgba(255,255,255,.12);
                  border-radius:5px;margin-top:7px;overflow:hidden;
                ">
                  <div style="
                    width:${progress}%;height:100%;
                    background:#9b80e8;
                  "></div>
                </div>
                <div style="font-size:9px;opacity:.5;margin-top:3px;">
                  ${Math.min(value, title.goal)} / ${title.goal}
                </div>
              ` : ""}
            </div>
          </div>
        `;
      }).join("")}
    `;

    const cardsContainer = document.getElementById("vaultTitleCards082");

    if (cardsContainer.innerHTML !== cards) {
      cardsContainer.innerHTML = cards;
    }
  }

  let scheduled = false;

  const observer = new MutationObserver(() => {
    if (scheduled) return;

    scheduled = true;

    requestAnimationFrame(() => {
      scheduled = false;
      updateTitles();
    });
  });

  function start() {
    updateTitles();

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }

})();


/* =========================================
   VAULT — ARCHIVIST RANKS 0.9
========================================= */

(()=>{
 const PANEL_ID="vaultRanks09";
 const STYLE_ID="vaultRanks09Styles";

 const RANKS=[
  {id:"novice",fr:"Novice",en:"Novice",icon:"📜",points:0},
  {id:"explorer",fr:"Explorateur",en:"Explorer",icon:"🧭",points:100},
  {id:"collector",fr:"Collectionneur",en:"Collector",icon:"🗝️",points:250},
  {id:"guardian",fr:"Gardien",en:"Guardian",icon:"🛡️",points:500},
  {id:"master",fr:"Maître archiviste",en:"Master Archivist",icon:"🏛️",points:900},
  {id:"legend",fr:"Légende",en:"Legend",icon:"👑",points:1500},
  {id:"mythic",fr:"Archiviste mythique",en:"Mythic Archivist",icon:"💎",points:2500}
 ];

 function getScore(){
  return (Number(state.xp)||0)
   +((state.completedDays||[]).length*10)
   +((state.unlocked||[]).length*25)
   +((state.achievements||[]).length*50);
 }

 function getRank(score){
  let result=RANKS[0];

  RANKS.forEach(rank=>{
   if(score>=rank.points)result=rank;
  });

  return result;
 }

 function addStyles(){
  if(document.getElementById(STYLE_ID))return;

  const style=document.createElement("style");
  style.id=STYLE_ID;
  style.textContent=`
   #${PANEL_ID}{
    background:linear-gradient(135deg,#171c2b,#29213e);
    border:1px solid #6654a8;
    border-radius:16px;
    padding:20px;
    margin:0 0 22px;
    color:white;
   }
   #${PANEL_ID} .vr-heading{
    font-size:11px;
    letter-spacing:2px;
    color:#b7a5ff;
    font-weight:800;
    margin-bottom:18px;
   }
   #${PANEL_ID} .vr-current{
    display:flex;
    align-items:center;
    gap:14px;
    margin-bottom:18px;
   }
   #${PANEL_ID} .vr-icon{
    width:58px;
    height:58px;
    display:flex;
    align-items:center;
    justify-content:center;
    background:#30264f;
    border:1px solid #806acb;
    border-radius:14px;
    font-size:29px;
    flex-shrink:0;
   }
   #${PANEL_ID} .vr-name{
    font-size:19px;
    font-weight:800;
   }
   #${PANEL_ID} .vr-score{
    color:#b7a5ff;
    font-size:11px;
    margin-top:5px;
   }
   #${PANEL_ID} .vr-progress-info{
    display:flex;
    justify-content:space-between;
    gap:10px;
    font-size:10px;
    color:#aebbd2;
    margin-bottom:8px;
   }
   #${PANEL_ID} .vr-track{
    height:9px;
    background:#0c1220;
    border-radius:20px;
    overflow:hidden;
    border:1px solid #30394e;
   }
   #${PANEL_ID} .vr-fill{
    height:100%;
    width:0%;
    background:linear-gradient(90deg,#806acb,#c2a5ff);
    border-radius:20px;
    transition:width .3s ease;
   }
   #${PANEL_ID} .vr-next{
    font-size:10px;
    color:#aebbd2;
    margin-top:8px;
   }
   #${PANEL_ID} .vr-history-title{
    font-size:10px;
    letter-spacing:1.5px;
    color:#b7a5ff;
    margin:22px 0 10px;
    font-weight:800;
   }
   #${PANEL_ID} .vr-history{
    display:grid;
    gap:7px;
   }
   #${PANEL_ID} .vr-history-item{
    display:flex;
    align-items:center;
    justify-content:space-between;
    gap:10px;
    padding:9px 11px;
    background:#0c1220;
    border:1px solid #30394e;
    border-radius:8px;
    font-size:11px;
   }
   #${PANEL_ID} .vr-history-item span:last-child{
    color:#9b8acb;
    font-size:10px;
   }
  `;
  document.head.appendChild(style);
 }

 function createPanel(){
  const view=document.getElementById("profileView");
  if(!view||document.getElementById(PANEL_ID))return;

  const panel=document.createElement("section");
  panel.id=PANEL_ID;

  panel.innerHTML=`
   <div class="vr-heading">🏆 <span id="vrHeading"></span></div>

   <div class="vr-current">
    <div class="vr-icon" id="vrIcon"></div>
    <div>
     <div class="vr-name" id="vrName"></div>
     <div class="vr-score" id="vrScore"></div>
    </div>
   </div>

   <div class="vr-progress-info">
    <span id="vrProgressLabel"></span>
    <span id="vrProgressNumbers"></span>
   </div>

   <div class="vr-track">
    <div class="vr-fill" id="vrProgressBar"></div>
   </div>

   <div class="vr-next" id="vrNext"></div>

   <div class="vr-history-title" id="vrHistoryTitle"></div>
   <div class="vr-history" id="vrHistory"></div>
  `;

  const profile=document.getElementById("vaultPlayerProfile");

  if(profile){
   profile.insertAdjacentElement("afterend",panel);
  }else{
   view.prepend(panel);
  }
 }

 function setText(id,value){
  const element=document.getElementById(id);
  if(element&&element.textContent!==String(value)){
   element.textContent=value;
  }
 }

 function updateRanks(){
  const panel=document.getElementById(PANEL_ID);
  if(!panel)return;

  const lang=language==="fr"?"fr":"en";
  const score=getScore();

  if(!Array.isArray(state.vaultRankHistory)){
   state.vaultRankHistory=[];
  }

  let changed=false;

  // Enregistrer les nouveaux rangs obtenus
  RANKS.forEach(rank=>{
   if(score>=rank.points&&
      !state.vaultRankHistory.some(item=>item.id===rank.id)){
    state.vaultRankHistory.push({
     id:rank.id,
     date:new Date().toISOString()
    });
    changed=true;
   }
  });

  if(changed)saveState();

  const history=state.vaultRankHistory;
  const highestHistory=history.reduce((highest,item)=>{
   const found=RANKS.find(rank=>rank.id===item.id);
   return found&&found.points>highest.points?found:highest;
  },RANKS[0]);

  const currentRank=getRank(Math.max(score,highestHistory.points));
  const currentIndex=RANKS.findIndex(rank=>rank.id===currentRank.id);
  const nextRank=RANKS[currentIndex+1];

  setText("vrHeading",lang==="fr"?"VOTRE RANG":"YOUR RANK");
  setText("vrIcon",currentRank.icon);
  setText("vrName",currentRank[lang]);
  setText("vrScore",score+" "+(lang==="fr"?"POINTS DE RANG":"RANK POINTS"));

  let percentage=100;
  let remaining=0;

  if(nextRank){
   const range=nextRank.points-currentRank.points;
   const progress=score-currentRank.points;
   percentage=Math.max(0,Math.min(100,(progress/range)*100));
   remaining=Math.max(0,nextRank.points-score);
  }

  const bar=document.getElementById("vrProgressBar");
  if(bar)bar.style.width=percentage+"%";

  setText("vrProgressLabel",
   lang==="fr"?"PROCHAIN RANG":"NEXT RANK");

  setText("vrProgressNumbers",
   nextRank?score+"/"+nextRank.points:"MAXIMUM");

  setText("vrNext",
   nextRank
    ?(lang==="fr"
      ?"Encore "+remaining+" points pour devenir "+nextRank.fr
      :remaining+" more points to become "+nextRank.en)
    :(lang==="fr"?"Rang maximum atteint !":"Maximum rank reached!"));

  setText("vrHistoryTitle",
   lang==="fr"?"HISTORIQUE DES RANGS":"RANK HISTORY");

  const historyElement=document.getElementById("vrHistory");

  const historyHTML=history
   .slice()
   .sort((a,b)=>{
    const rankA=RANKS.find(r=>r.id===a.id);
    const rankB=RANKS.find(r=>r.id===b.id);
    return (rankB?.points||0)-(rankA?.points||0);
   })
   .map(item=>{
    const rank=RANKS.find(r=>r.id===item.id);
    if(!rank)return "";

    const date=new Date(item.date).toLocaleDateString(
     lang==="fr"?"fr-FR":"en-GB"
    );

    return `
     <div class="vr-history-item">
      <span>${rank.icon} ${rank[lang]}</span>
      <span>${date}</span>
     </div>
    `;
   }).join("");

  if(historyElement&&historyElement.innerHTML!==historyHTML){
   historyElement.innerHTML=historyHTML;
  }
 }

 addStyles();
 createPanel();

 const previousRender=render;

 render=function(){
  previousRender();
  createPanel();
  updateRanks();
 };

 const observer=new MutationObserver(()=>{
  if(!document.getElementById(PANEL_ID)){
   createPanel();
  }
  updateRanks();
 });

 observer.observe(document.body,{
  childList:true,
  subtree:true
 });

 render();
})();


/* =========================================
   VAULT — DAILY REWARDS 1.0 SAFE
   No additional MutationObserver
========================================= */

(()=>{
 const PANEL_ID="vaultDailyRewards10";
 const STYLE_ID="vaultDailyRewards10Styles";
 const STORAGE_KEY="vault_mvp_01";

 function todayKey(){
  const d=new Date();
  return [
   d.getFullYear(),
   String(d.getMonth()+1).padStart(2,"0"),
   String(d.getDate()).padStart(2,"0")
  ].join("-");
 }

 function dayNumber(date){
  const p=date.split("-").map(Number);
  return Math.floor(Date.UTC(p[0],p[1]-1,p[2])/86400000);
 }

 function rewardForDay(day){
  if(day===1)return 15;
  if(day===2)return 20;
  if(day===3)return 30;
  if(day===7)return 75;
  if(day===14)return 100;
  if(day===30)return 200;
  if(day>=4&&day<=6)return 35;
  if(day>=8&&day<=13)return 40;
  if(day>=15&&day<=29)return 50;
  return 50;
 }

 function getDaily(){
  if(!state.vaultDaily10){
   state.vaultDaily10={
    lastClaimDate:"",
    streak:0,
    totalClaims:0
   };
  }
  return state.vaultDaily10;
 }

 function saveDaily(){
  try{
   const saved=JSON.parse(localStorage.getItem(STORAGE_KEY))||{};

   if(saved.selectedVaultTitle){
    state.selectedVaultTitle=saved.selectedVaultTitle;
   }

   if(saved.vaultTitles){
    state.vaultTitles=saved.vaultTitles;
   }
  }catch(e){}

  saveState();
 }

 function addStyles(){
  if(document.getElementById(STYLE_ID))return;

  const style=document.createElement("style");
  style.id=STYLE_ID;
  style.textContent=`
   #${PANEL_ID}{
    background:linear-gradient(135deg,#171c2b,#30213d);
    border:1px solid #806acb;
    border-radius:16px;
    padding:20px;
    margin:0 0 22px;
    color:white;
   }
   #${PANEL_ID} .dr-heading{
    color:#d4c5ff;
    font-size:11px;
    font-weight:800;
    letter-spacing:2px;
    margin-bottom:17px;
   }
   #${PANEL_ID} .dr-main{
    display:flex;
    align-items:center;
    gap:14px;
    margin-bottom:17px;
   }
   #${PANEL_ID} .dr-icon{
    width:58px;height:58px;
    display:flex;align-items:center;justify-content:center;
    flex-shrink:0;border-radius:14px;
    background:#3a2b55;border:1px solid #806acb;
    font-size:29px;
   }
   #${PANEL_ID} .dr-title{font-size:18px;font-weight:800}
   #${PANEL_ID} .dr-description{
    color:#b9b5cc;font-size:11px;margin-top:5px;
   }
   #${PANEL_ID} .dr-stats{
    display:grid;grid-template-columns:1fr 1fr;
    gap:9px;margin-bottom:17px;
   }
   #${PANEL_ID} .dr-stat{
    background:#0c1220;border:1px solid #30394e;
    border-radius:9px;padding:12px;text-align:center;
   }
   #${PANEL_ID} .dr-stat strong{
    display:block;color:#c2a5ff;font-size:20px;margin-bottom:4px;
   }
   #${PANEL_ID} .dr-stat span{
    color:#aebbd2;font-size:9px;letter-spacing:1px;
   }
   #${PANEL_ID} .dr-days{
    display:grid;grid-template-columns:repeat(7,1fr);
    gap:5px;margin-bottom:17px;
   }
   #${PANEL_ID} .dr-day{
    min-width:0;padding:9px 2px;text-align:center;
    background:#0c1220;border:1px solid #30394e;
    border-radius:8px;
   }
   #${PANEL_ID} .dr-day.active{
    background:#3a2b55;border-color:#a58be9;
   }
   #${PANEL_ID} .dr-day strong{display:block;font-size:13px}
   #${PANEL_ID} .dr-day span{
    display:block;font-size:8px;color:#b9b5cc;margin-top:5px;
   }
   #${PANEL_ID} .dr-button{
    width:100%;padding:13px;border-radius:8px;
    border:1px solid #a58be9;background:#49356b;
    color:white;font-weight:800;cursor:pointer;font-size:12px;
   }
   #${PANEL_ID} .dr-button:disabled{opacity:.55;cursor:default}
   #${PANEL_ID} .dr-message{
    text-align:center;color:#c2b6e8;
    font-size:10px;margin-top:10px;min-height:14px;
   }
  `;
  document.head.appendChild(style);
 }

 function createPanel(){
  const view=document.getElementById("profileView");
  if(!view||document.getElementById(PANEL_ID))return;

  const panel=document.createElement("section");
  panel.id=PANEL_ID;

  panel.innerHTML=`
   <div class="dr-heading" id="drHeading10"></div>
   <div class="dr-main">
    <div class="dr-icon">🎁</div>
    <div>
     <div class="dr-title" id="drTitle10"></div>
     <div class="dr-description" id="drDescription10"></div>
    </div>
   </div>
   <div class="dr-stats">
    <div class="dr-stat">
     <strong id="drStreak10">0</strong>
     <span id="drStreakLabel10"></span>
    </div>
    <div class="dr-stat">
     <strong id="drTotal10">0</strong>
     <span id="drTotalLabel10"></span>
    </div>
   </div>
   <div class="dr-days" id="drDays10"></div>
   <button class="dr-button" id="drClaim10"></button>
   <div class="dr-message" id="drMessage10"></div>
  `;

  const profile=document.getElementById("vaultPlayerProfile");

  if(profile)profile.insertAdjacentElement("afterend",panel);
  else view.prepend(panel);

  document.getElementById("drClaim10").addEventListener("click",claim);
 }

 function setText(id,value){
  const el=document.getElementById(id);
  if(el&&el.textContent!==String(value)){
   el.textContent=value;
  }
 }

 function claim(){
  const data=getDaily();
  const today=todayKey();

  if(data.lastClaimDate===today)return;

  if(data.lastClaimDate){
   const difference=dayNumber(today)-dayNumber(data.lastClaimDate);
   data.streak=difference===1?data.streak+1:1;
  }else{
   data.streak=1;
  }

  const reward=rewardForDay(data.streak);

  data.lastClaimDate=today;
  data.totalClaims=(data.totalClaims||0)+1;

  state.xp=(Number(state.xp)||0)+reward;

  saveDaily();
  render();

  if(typeof showToast==="function"){
   showToast(language==="fr"
    ?"Récompense quotidienne : +"+reward+" XP !"
    :"Daily reward: +"+reward+" XP!");
  }
 }

 function updatePanel(){
  const panel=document.getElementById(PANEL_ID);
  if(!panel)return;

  const lang=language==="fr"?"fr":"en";
  const data=getDaily();
  const today=todayKey();
  const claimed=data.lastClaimDate===today;

  const currentStreak=claimed?data.streak:
   (data.lastClaimDate&&dayNumber(today)-dayNumber(data.lastClaimDate)===1
    ?data.streak+1:1);

  const reward=rewardForDay(currentStreak);

  setText("drHeading10",lang==="fr"?"🎁 RÉCOMPENSES QUOTIDIENNES":"🎁 DAILY REWARDS");
  setText("drTitle10",lang==="fr"?"Votre récompense vous attend":"Your reward is waiting");
  setText("drDescription10",lang==="fr"
   ?"Revenez chaque jour pour faire grandir votre série."
   :"Return every day to build your streak.");

  setText("drStreak10",data.streak||0);
  setText("drTotal10",data.totalClaims||0);
  setText("drStreakLabel10",lang==="fr"?"JOURS CONSÉCUTIFS":"DAILY STREAK");
  setText("drTotalLabel10",lang==="fr"?"RÉCOMPENSES RÉCLAMÉES":"REWARDS CLAIMED");

  const days=document.getElementById("drDays10");
  const html=[1,2,3,4,5,6,7].map(day=>`
   <div class="dr-day ${currentStreak>=day?"active":""}">
    <strong>${day}</strong>
    <span>+${rewardForDay(day)} XP</span>
   </div>
  `).join("");

  if(days&&days.innerHTML!==html)days.innerHTML=html;

  const button=document.getElementById("drClaim10");
  if(button){
   button.disabled=claimed;
   button.textContent=claimed
    ?(lang==="fr"?"✓ RÉCOMPENSE RÉCUPÉRÉE":"✓ REWARD CLAIMED")
    :(lang==="fr"?"RÉCUPÉRER +"+reward+" XP":"CLAIM +"+reward+" XP");
  }

  setText("drMessage10",claimed
   ?(lang==="fr"?"Revenez demain pour votre prochaine récompense."
    :"Come back tomorrow for your next reward.")
   :(lang==="fr"?"Jour "+currentStreak+" de votre prochaine série"
    :"Day "+currentStreak+" of your next streak"));
 }

 addStyles();

 const previousRender=render;

 render=function(){
  previousRender();
  createPanel();
  updatePanel();
 };

 render();
})();


/* =========================================
   VAULT 1.1 — WEEKLY SIDE MISSIONS
========================================= */

(()=>{
 const PANEL_ID = "vaultMissions11";
 const STYLE_ID = "vaultMissions11Styles";

 const MISSIONS = [
  {
   id:"challenges",
   icon:"⚔️",
   name:"Persévérant",
   description:"Terminer 3 défis",
   target:3,
   reward:50,
   type:"challenges"
  },
  {
   id:"xp",
   icon:"✨",
   name:"Enrichissement",
   description:"Gagner 100 XP",
   target:100,
   reward:75,
   type:"xp"
  },
  {
   id:"artifacts",
   icon:"🗝️",
   name:"Collectionneur",
   description:"Débloquer 1 artefact",
   target:1,
   reward:50,
   type:"artifacts"
  }
 ];

 function weekKey(){
  const d = new Date();
  d.setHours(0,0,0,0);
  d.setDate(d.getDate() - ((d.getDay()+6)%7));
  return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
 }

 function counts(){
  return {
   challenges:Array.isArray(state.completedDays) ? state.completedDays.length : 0,
   xp:Number(state.xp)||0,
   artifacts:Array.isArray(state.unlocked) ? state.unlocked.length : 0
  };
 }

 function saveMissions(){
  saveState();
 }

 function ensureData(){
  const currentWeek = weekKey();
  const current = counts();

  if(!state.vaultMissions11 || state.vaultMissions11.week !== currentWeek){
   state.vaultMissions11 = {
    week:currentWeek,
    baseChallenges:current.challenges,
    baseXp:current.xp,
    baseArtifacts:current.artifacts,
    claimed:[]
   };
   saveMissions();
  }

  if(!Array.isArray(state.vaultMissions11.claimed)){
   state.vaultMissions11.claimed = [];
  }
 }

 function getProgress(mission){
  const data = state.vaultMissions11;
  const current = counts();

  if(mission.type==="challenges"){
   return Math.max(0,current.challenges-data.baseChallenges);
  }

  if(mission.type==="xp"){
   return Math.max(0,current.xp-data.baseXp);
  }

  if(mission.type==="artifacts"){
   return Math.max(0,current.artifacts-data.baseArtifacts);
  }

  return 0;
 }

 function addStyles(){
  if(document.getElementById(STYLE_ID)) return;

  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = `
   #${PANEL_ID}{
    margin:18px 0;
    padding:20px;
    border:1px solid rgba(255,255,255,.12);
    border-radius:16px;
    background:rgba(20,25,45,.72);
    color:inherit;
   }
   #${PANEL_ID} .vm11-subtitle{
    opacity:.65;
    font-size:12px;
    margin:5px 0 18px;
   }
   #${PANEL_ID} .vm11-mission{
    padding:14px 0;
    border-top:1px solid rgba(255,255,255,.09);
   }
   #${PANEL_ID} .vm11-top{
    display:flex;
    justify-content:space-between;
    gap:10px;
    align-items:center;
   }
   #${PANEL_ID} .vm11-name{
    font-weight:700;
   }
   #${PANEL_ID} .vm11-description{
    opacity:.7;
    font-size:13px;
    margin-top:4px;
   }
   #${PANEL_ID} .vm11-reward{
    font-size:12px;
    white-space:nowrap;
    opacity:.85;
   }
   #${PANEL_ID} .vm11-progress{
    height:6px;
    background:rgba(255,255,255,.12);
    border-radius:10px;
    overflow:hidden;
    margin:12px 0 8px;
   }
   #${PANEL_ID} .vm11-progress-fill{
    height:100%;
    background:#a78bfa;
    border-radius:10px;
    transition:width .25s;
   }
   #${PANEL_ID} .vm11-bottom{
    display:flex;
    justify-content:space-between;
    align-items:center;
    gap:10px;
    font-size:12px;
    opacity:.8;
   }
   #${PANEL_ID} .vm11-claim{
    border:0;
    border-radius:8px;
    padding:8px 13px;
    background:#a78bfa;
    color:#171326;
    font-weight:700;
    cursor:pointer;
   }
   #${PANEL_ID} .vm11-claim:disabled{
    opacity:.4;
    cursor:default;
   }
  `;
  document.head.appendChild(style);
 }

 function createPanel(){
  if(document.getElementById(PANEL_ID)) return;

  const profile = document.getElementById("profileView");
  if(!profile) return;

  const panel = document.createElement("section");
  panel.id = PANEL_ID;

  panel.innerHTML = `
   <div style="font-size:18px;font-weight:800">
    📜 MISSIONS SECONDAIRES
   </div>
   <div class="vm11-subtitle">
    De nouveaux objectifs chaque semaine
   </div>
   <div id="vm11List"></div>
  `;

  const profileCard = document.getElementById("vaultPlayerProfile");

  if(profileCard && profileCard.parentElement === profile){
   profileCard.insertAdjacentElement("afterend",panel);
  }else{
   profile.prepend(panel);
  }

  panel.addEventListener("click",function(event){
   const button = event.target.closest("[data-vm11-claim]");
   if(!button) return;

   const mission = MISSIONS.find(m=>m.id===button.dataset.vm11Claim);
   if(!mission) return;

   ensureData();

   const progress = getProgress(mission);
   const data = state.vaultMissions11;

   if(progress < mission.target) return;
   if(data.claimed.includes(mission.id)) return;

   data.claimed.push(mission.id);
   state.xp = (Number(state.xp)||0) + mission.reward;

   // Ne pas compter les XP de cette récompense
   // dans la progression de la mission XP.
   if(mission.type==="xp"){
    data.baseXp += mission.reward;
   }

   saveMissions();
   render();
  });
 }

 function updatePanel(){
  ensureData();
  createPanel();

  const list = document.getElementById("vm11List");
  if(!list) return;

  list.innerHTML = MISSIONS.map(mission=>{
   const progress = getProgress(mission);
   const completed = progress >= mission.target;
   const claimed = state.vaultMissions11.claimed.includes(mission.id);
   const percent = Math.min(100,(progress/mission.target)*100);

   let buttonText = "En cours";
   if(claimed) buttonText = "Réclamée ✓";
   else if(completed) buttonText = "Réclamer";

   return `
    <div class="vm11-mission">
     <div class="vm11-top">
      <div>
       <div class="vm11-name">${mission.icon} ${mission.name}</div>
       <div class="vm11-description">${mission.description}</div>
      </div>
      <div class="vm11-reward">+${mission.reward} XP</div>
     </div>

     <div class="vm11-progress">
      <div class="vm11-progress-fill" style="width:${percent}%"></div>
     </div>

     <div class="vm11-bottom">
      <span>${Math.min(progress,mission.target)} / ${mission.target}</span>
      <button
       class="vm11-claim"
       data-vm11-claim="${mission.id}"
       ${(!completed || claimed)?"disabled":""}>
       ${buttonText}
      </button>
     </div>
    </div>
   `;
  }).join("");
 }

 addStyles();
 ensureData();

 if(typeof render === "function"){
  const previousRender = render;

  render = function(){
   previousRender();
   updatePanel();
  };

  render();
 }
})();


/* =========================================
   VAULT 1.2 — SPECIAL EVENT
   THE AWAKENING OF RELICS
========================================= */

(()=>{
 const PANEL_ID = "vaultEvent12";
 const STYLE_ID = "vaultEvent12Styles";
 const EVENT_DURATION = 7 * 24 * 60 * 60 * 1000;

 const OBJECTIVES = [
  {id:"first",icon:"📜",name:"Le premier éveil",desc:"Terminer 1 défi",target:1,type:"challenges",reward:50},
  {id:"three",icon:"⚔️",name:"La persévérance",desc:"Terminer 3 défis",target:3,type:"challenges",reward:100},
  {id:"xp",icon:"✨",name:"Énergie ancienne",desc:"Gagner 150 XP",target:150,type:"xp",reward:100},
  {id:"artifact",icon:"🗝️",name:"La découverte",desc:"Débloquer 1 artefact",target:1,type:"artifacts",reward:100},
  {id:"final",icon:"🏛️",name:"L'éveil ultime",desc:"Terminer 5 défis",target:5,type:"challenges",reward:200}
 ];

 function count(){
  return {
   challenges:Array.isArray(state.completedDays)?state.completedDays.length:0,
   xp:Number(state.xp)||0,
   artifacts:Array.isArray(state.unlocked)?state.unlocked.length:0
  };
 }

 function init(){
  if(!state.vaultEvent12){
   const c=count();
   state.vaultEvent12={
    start:Date.now(),
    baseChallenges:c.challenges,
    baseXp:c.xp,
    baseArtifacts:c.artifacts,
    claimed:[],
    completed:false
   };
   saveState();
  }
 }

 function expired(){
  return Date.now() >= state.vaultEvent12.start + EVENT_DURATION;
 }

 function progress(m){
  const c=count();
  const e=state.vaultEvent12;

  if(m.type==="challenges")
   return Math.max(0,c.challenges-e.baseChallenges);

  if(m.type==="xp")
   return Math.max(0,c.xp-e.baseXp);

  if(m.type==="artifacts")
   return Math.max(0,c.artifacts-e.baseArtifacts);

  return 0;
 }

 function styles(){
  if(document.getElementById(STYLE_ID))return;

  const s=document.createElement("style");
  s.id=STYLE_ID;
  s.textContent=`
   #${PANEL_ID}{
    margin:20px 0;
    padding:22px;
    border:1px solid rgba(167,139,250,.35);
    border-radius:18px;
    background:linear-gradient(145deg,rgba(42,30,65,.95),rgba(17,24,39,.95));
    color:inherit;
   }
   #${PANEL_ID} .ve12-muted{
    opacity:.7;
    font-size:12px;
   }
   #${PANEL_ID} .ve12-objective{
    padding:15px 0;
    border-top:1px solid rgba(255,255,255,.1);
   }
   #${PANEL_ID} .ve12-head{
    display:flex;
    justify-content:space-between;
    align-items:center;
    gap:10px;
   }
   #${PANEL_ID} .ve12-progress{
    height:6px;
    border-radius:10px;
    background:rgba(255,255,255,.12);
    overflow:hidden;
    margin:10px 0;
   }
   #${PANEL_ID} .ve12-fill{
    height:100%;
    background:linear-gradient(90deg,#8b5cf6,#c4b5fd);
   }
   #${PANEL_ID} .ve12-btn{
    border:0;
    border-radius:8px;
    padding:8px 13px;
    font-weight:700;
    background:#c4b5fd;
    color:#241638;
    cursor:pointer;
   }
   #${PANEL_ID} .ve12-btn:disabled{
    opacity:.4;
    cursor:default;
   }
   #${PANEL_ID} .ve12-banner{
    padding:15px;
    border-radius:12px;
    background:rgba(167,139,250,.12);
    margin:15px 0;
   }
  `;
  document.head.appendChild(s);
 }

 function create(){
  if(document.getElementById(PANEL_ID))return;

  const profile=document.getElementById("profileView");
  if(!profile)return;

  const panel=document.createElement("section");
  panel.id=PANEL_ID;

  panel.innerHTML=`
   <div style="font-size:20px;font-weight:900">
    ✦ ÉVEIL DES RELIQUES
   </div>
   <div class="ve12-muted" style="margin-top:5px">
    ÉVÉNEMENT SPÉCIAL · ÉDITION 01
   </div>
   <div id="ve12Countdown" class="ve12-banner"></div>
   <div id="ve12Objectives"></div>
   <div id="ve12Exclusive"></div>
  `;

  const profileCard=document.getElementById("vaultPlayerProfile");

  if(profileCard && profileCard.parentElement===profile){
   profileCard.insertAdjacentElement("afterend",panel);
  }else{
   profile.prepend(panel);
  }

  panel.addEventListener("click",function(event){
   const btn=event.target.closest("[data-ve12]");
   if(!btn)return;

   const id=btn.dataset.ve12;
   const obj=OBJECTIVES.find(x=>x.id===id);
   if(!obj)return;

   if(expired())return;

   const e=state.vaultEvent12;
   if(e.claimed.includes(id))return;
   if(progress(obj)<obj.target)return;

   e.claimed.push(id);
   state.xp=(Number(state.xp)||0)+obj.reward;

   if(id==="final"){
    e.completed=true;
    e.exclusiveRelic="🌌";
   }

   saveState();
   render();
  });
 }

 function update(){
  init();
  create();

  const panel=document.getElementById(PANEL_ID);
  if(!panel)return;

  const countdown=document.getElementById("ve12Countdown");
  const list=document.getElementById("ve12Objectives");
  const exclusive=document.getElementById("ve12Exclusive");

  if(expired()){
   countdown.innerHTML="<strong>⏳ Événement terminé</strong><br><span class='ve12-muted'>L'Éveil des reliques est clos.</span>";
  }else{
   const remaining=state.vaultEvent12.start+EVENT_DURATION-Date.now();
   const days=Math.floor(remaining/86400000);
   const hours=Math.floor((remaining%86400000)/3600000);
   const mins=Math.floor((remaining%3600000)/60000);

   countdown.innerHTML=
    "<strong>⏳ Temps restant</strong><br>"+
    days+" j · "+hours+" h · "+mins+" min";
  }

  list.innerHTML=OBJECTIVES.map(m=>{
   const p=progress(m);
   const done=p>=m.target;
   const claimed=state.vaultEvent12.claimed.includes(m.id);
   const pct=Math.min(100,p/m.target*100);

   let label="En cours";
   if(claimed)label="Réclamé ✓";
   else if(done)label="Réclamer";

   return `
    <div class="ve12-objective">
     <div class="ve12-head">
      <div>
       <strong>${m.icon} ${m.name}</strong>
       <div class="ve12-muted">${m.desc}</div>
      </div>
      <strong>+${m.reward} XP</strong>
     </div>
     <div class="ve12-progress">
      <div class="ve12-fill" style="width:${pct}%"></div>
     </div>
     <div class="ve12-head">
      <span class="ve12-muted">${Math.min(p,m.target)} / ${m.target}</span>
      <button class="ve12-btn"
       data-ve12="${m.id}"
       ${(!done||claimed||expired())?"disabled":""}>
       ${label}
      </button>
     </div>
    </div>
   `;
  }).join("");

  exclusive.innerHTML=state.vaultEvent12.completed?`
   <div class="ve12-banner">
    <div style="font-size:22px">🌌</div>
    <strong>Relique exclusive obtenue</strong>
    <div class="ve12-muted">Le Sceau de l'Éveil — Édition 01</div>
   </div>
  `:`
   <div class="ve12-banner">
    <strong>🌌 Récompense ultime</strong>
    <div class="ve12-muted">
     Terminez l'objectif final pour obtenir le Sceau de l'Éveil.
    </div>
   </div>
  `;
 }

 styles();
 init();

 if(typeof render==="function"){
  const previousRender=render;

  render=function(){
   previousRender();
   update();
  };

  render();
 }
})();


/* =========================================
   VAULT — DEPLOYMENT STATUS 0.1
========================================= */

(function(){

 const badge=document.createElement("div");
 badge.id="vaultDeploymentStatus";

 const style=document.createElement("style");
 style.textContent=`
  #vaultDeploymentStatus{
   position:fixed;
   top:14px;
   right:14px;
   z-index:99999;
   display:flex;
   align-items:center;
   gap:9px;
   padding:10px 14px;
   border-radius:30px;
   background:#202638;
   border:1px solid #536078;
   color:white;
   font:600 11px Arial,sans-serif;
   box-shadow:0 4px 18px #0005;
  }
  #vaultDeploymentStatus .vault-status-dot{
   width:9px;
   height:9px;
   border-radius:50%;
   flex-shrink:0;
   background:#9ca3af;
  }
  #vaultDeploymentStatus.pending .vault-status-dot{
   background:#f59e0b;
   animation:vaultPulse 1s infinite;
  }
  #vaultDeploymentStatus.ready .vault-status-dot{
   background:#22c55e;
  }
  #vaultDeploymentStatus.error .vault-status-dot{
   background:#9ca3af;
  }
  @keyframes vaultPulse{
   50%{opacity:.25;transform:scale(.7)}
  }
 `;

 document.head.appendChild(style);
 document.body.appendChild(badge);

 const sourceURL=
  "https://raw.githubusercontent.com/thevaultgameofficial-lab/vault-app/main/app.js";

 async function checkDeployment(){

  try{
   const version=Date.now();

   badge.className="pending";
   badge.innerHTML=
    '<span class="vault-status-dot"></span><span>Vérification des mises à jour…</span>';

   const responses=await Promise.all([
    fetch(sourceURL+"?v="+version,{cache:"no-store"}),
    fetch("./app.js?v="+version,{cache:"no-store"})
   ]);

   if(!responses[0].ok||!responses[1].ok){
    throw new Error("Version inaccessible");
   }

   const versions=await Promise.all([
    responses[0].text(),
    responses[1].text()
   ]);

   if(versions[0]===versions[1]){
    badge.className="ready";
    badge.innerHTML=
     '<span class="vault-status-dot"></span><span>VAULT est à jour — Recharge possible</span>';
   }else{
    badge.className="pending";
    badge.innerHTML=
     '<span class="vault-status-dot"></span><span>Mise à jour en cours — Ne recharge pas</span>';
   }

  }catch(error){
   badge.className="error";
   badge.innerHTML=
    '<span class="vault-status-dot"></span><span>Vérification indisponible</span>';
  }
 }

 checkDeployment();
 setInterval(checkDeployment,3000);

})();



/* =========================================
   VAULT — INTERACTIVE ARMORED DOOR 3.3
========================================= */

(function(){

 const vault = document.querySelector('.vault-art');
 if(!vault) return;

 const door = vault.querySelector('.vault-door');
 if(!door) return;

 if(window.matchMedia('(hover: none)').matches) return;

 let mouseX = 0;
 let mouseY = 0;
 let frame = null;

 function updateDoor(){

  const openAngle = vault.matches(':hover') ? -17 : 0;

  door.style.transform =
   `rotateY(${openAngle + mouseX}deg) rotateX(${mouseY}deg)`;

  frame = null;
 }

 vault.addEventListener('mousemove', function(e){

  const rect = vault.getBoundingClientRect();

  const x = (e.clientX - rect.left) / rect.width;
  const y = (e.clientY - rect.top) / rect.height;

  mouseX = (x - 0.5) * 5;
  mouseY = (0.5 - y) * 3;

  if(!frame) frame = requestAnimationFrame(updateDoor);

 });

 vault.addEventListener('mouseenter', function(){
  if(!frame) frame = requestAnimationFrame(updateDoor);
 });

 vault.addEventListener('mouseleave', function(){

  mouseX = 0;
  mouseY = 0;

  if(!frame) frame = requestAnimationFrame(updateDoor);

 });

})();


/* =========================================
   VAULT — PUBLIC LEADERBOARD 1.0
========================================= */

(function () {
  const SUPABASE_URL = "https://fohjpeurnbssdhvvcxhz.supabase.co";
  const SUPABASE_KEY = "sb_publishable_NvhBiJItkvyGzUpRHtrVmg_7-gIihPu";

  const script = document.createElement("script");
  script.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";

  script.onload = initLeaderboard;
  script.onerror = () => console.error("VAULT: Supabase indisponible");

  document.head.appendChild(script);

  async function initLeaderboard() {
    const client = window.supabase.createClient(
      SUPABASE_URL,
      SUPABASE_KEY
    );

    const { data: authData, error: authError } =
      await client.auth.getSession();

    if (authError) {
      console.error("VAULT Auth:", authError);
      return;
    }

    let user = authData.session?.user;

    if (!user) {
      const { data, error } = await client.auth.signInAnonymously();

      if (error) {
        console.error("VAULT Anonymous Auth:", error);
        return;
      }

      user = data.user;
    }

    if (!user) return;

    window.VAULT_LEADERBOARD = {
      client,
      userId: user.id,
      refresh: refreshLeaderboard,
      publish: publishStats
    };

   createLeaderboardUI();

if (getNickname()) {
  await publishStats();
}

await refreshLeaderboard();
  }

  function getDeviceName() {
    const ua = navigator.userAgent;

    if (/Android|iPhone|iPad|Mobile/i.test(ua)) {
      return "Mobile";
    }

    if (/CrOS/i.test(ua)) {
      return "Chromebook";
    }

    return "Desktop";
  }

  function getNickname() {
  const profileName = (state.profileName || "").trim();

  // Le pseudo du Profil est prioritaire
  if (profileName && profileName !== "Archiviste") {
    return profileName.slice(0, 24);
  }

  // Sinon, réutilise un pseudo déjà choisi pour le classement
  return localStorage.getItem("vault_leaderboard_nickname") || "";
}

function ensureNickname() {
  let nickname = getNickname();

  if (nickname) return nickname;

  nickname = prompt("Choisis ton pseudo public VAULT :");

  if (!nickname || !nickname.trim()) return null;

  nickname = nickname.trim().slice(0, 24);

  localStorage.setItem("vault_leaderboard_nickname", nickname);

  return nickname;
}
  function getArchivistRank() {
    const score =
      (state.xp || 0) +
      (state.completedDays?.length || 0) * 10 +
      (state.unlocked?.length || 0) * 25 +
      (state.achievements?.length || 0) * 50;

    const ranks = [
      [2500, "Mythique"],
      [1500, "Légende"],
      [900, "Maître"],
      [500, "Gardien"],
      [250, "Collectionneur"],
      [100, "Explorateur"],
      [0, "Novice"]
    ];

    return ranks.find(rank => score >= rank[0])[1];
  }

  async function publishStats() {
    if (!window.VAULT_LEADERBOARD) return;

    const { client, userId } = window.VAULT_LEADERBOARD;

    const entry = {
      player_id: userId,
      nickname: getNickname(),
      device: getDeviceName(),
      xp: state.xp || 0,
      artifacts: state.unlocked?.length || 0,
      challenges: state.completedDays?.length || 0,
      achievements: state.achievements?.length || 0,
      archivist_rank: getArchivistRank(),
      updated_at: new Date().toISOString()
    };

    const { error } = await client
      .from("vault_leaderboard")
      .upsert(entry, { onConflict: "player_id" });

    if (error) {
      console.error("VAULT Publish:", error);
    }
  }
window.getArchivistRank=getArchivistRank;
 
  function createLeaderboardUI() {
    if (document.getElementById("leaderboardView")) return;

    const profile = document.getElementById("profileView");
    if (!profile) return;

    const view = document.createElement("section");
    view.id = "leaderboardView";
    view.className = "view";

    view.innerHTML = `
      <div style="padding:24px 16px 110px">
        <p style="color:#d8bb7a;letter-spacing:3px;font-size:11px">
          VAULT NETWORK
        </p>

        <h2 style="font-family:'Playfair Display';font-size:30px">
          Classement
        </h2>

        <p style="color:#96969c;font-size:13px">
          Compare ton héritage avec les autres archivistes.
        </p>

        <div id="vaultLeaderboardStatus"
          style="margin:20px 0;color:#96969c;font-size:13px">
          Connexion au réseau...
        </div>

        <div id="vaultLeaderboardList"></div>

        <button id="vaultLeaderboardRefresh"
          style="margin-top:20px;padding:12px 18px;border:1px solid #d8bb7a55;
          border-radius:12px;background:#1b1d23;color:#f0dca9">
          Actualiser le classement
        </button>
      </div>
    `;

    profile.parentElement.appendChild(view);

    const nav = document.querySelector(".bottom-nav");

    if (nav && !nav.querySelector('[data-tab="leaderboard"]')) {
      const button = document.createElement("button");
      button.className = "nav-item";
      button.dataset.tab = "leaderboard";
      button.innerHTML = "<span>🏆</span><small>Classement</small>";
      button.addEventListener("click", async () => {
  const nickname = ensureNickname();

  if (!nickname) return;

  await publishStats();
  await refreshLeaderboard();

  go("leaderboard");
});
      nav.appendChild(button);
      nav.style.gridTemplateColumns = "repeat(5, 1fr)";
    }

    document.getElementById("vaultLeaderboardRefresh")
      .addEventListener("click", async () => {
        await publishStats();
        await refreshLeaderboard();
      });
  }

  async function refreshLeaderboard() {
    if (!window.VAULT_LEADERBOARD) return;

    const { client, userId } = window.VAULT_LEADERBOARD;

    const status = document.getElementById("vaultLeaderboardStatus");
    const list = document.getElementById("vaultLeaderboardList");

    if (!status || !list) return;

    status.textContent = "Chargement des archivistes...";

    const { data, error } = await client
      .from("vault_leaderboard")
      .select("*")
      .order("xp", { ascending: false })
      .limit(100);

    if (error) {
      status.textContent = "Impossible de charger le classement.";
      console.error("VAULT Ranking:", error);
      return;
    }

    status.textContent = data.length + " archiviste(s) dans le classement.";

    if (!data.length) {
      list.innerHTML = "<p>Aucun archiviste pour le moment.</p>";
      return;
    }

    list.innerHTML = data.map((player, index) => {
      const isMe = player.player_id === userId;

      return `
        <div style="
          display:flex;
          align-items:center;
          gap:12px;
          padding:15px;
          margin:9px 0;
          border:1px solid ${isMe ? "#d8bb7a88" : "#292b32"};
          border-radius:14px;
          background:${isMe ? "#292419" : "#15171c"};
        ">
          <strong style="color:#d8bb7a;min-width:24px">
            #${index + 1}
          </strong>

          <div style="flex:1;min-width:0">
            <strong>${escapeHTML(player.nickname)}</strong>
            <div style="font-size:11px;color:#96969c;margin-top:4px">
              ${escapeHTML(player.device)} · ${escapeHTML(player.archivist_rank)}
              ${isMe ? " · Vous" : ""}
            </div>
            <div style="font-size:11px;color:#96969c;margin-top:5px">
              ${player.artifacts} artefacts ·
              ${player.challenges} défis ·
              ${player.achievements} succès
            </div>
          </div>

          <strong style="color:#f0dca9;white-space:nowrap">
            ${Number(player.xp).toLocaleString("fr-FR")} XP
          </strong>
        </div>
      `;
    }).join("");
  }

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);
  }

})();

/* =========================================================
   VAULT SUDOKU — MODULE 1.0
   À coller TOUT À LA FIN de app.js (après le leaderboard VAULT)
   Dépendances : state, saveState(), render(), todayKey()
========================================================= */
(() => {
  "use strict";
  if (window.VAULT_SUDOKU) return;

  const DAILY_XP = { easy: 25, normal: 50, hard: 100 };
  const LABELS = { easy: "Initiation", normal: "Équilibré", hard: "Expert" };
  const KEY = "vault_mvp_01";
  const $ = id => document.getElementById(id);
  const dayKey = () => typeof todayKey === "function"
    ? todayKey() : new Date().toLocaleDateString("en-CA");
  const fresh = () => ({
    games: 0, wins: 0, streak: 0, bestTime: null,
    bestByDifficulty: {}, totalSeconds: 0, errors: 0,
    hints: 0, perfectWins: 0, dailyWins: 0,
    quests: {}, badges: [], titles: []
  });

  function data() {
    if (!state.vaultSudoku) state.vaultSudoku = {};
    const s = state.vaultSudoku;
    s.stats = Object.assign(fresh(), s.stats || {});
    s.quests ||= {};
    s.badges ||= [];
    s.titles ||= [];
    return s;
  }
  function persist() { saveState(); }
  function shuffle(a) {
    for (let i=a.length-1;i>0;i--) {
      const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]];
    }
    return a;
  }
  const box = i => Math.floor(i/27)*3 + Math.floor((i%9)/3);

  function solveCount(input, limit=2) {
    const g=input.slice(), rows=Array(9).fill(0), cols=Array(9).fill(0), boxes=Array(9).fill(0);
    for(let i=0;i<81;i++) if(g[i]) {
      const bit=1<<g[i], r=Math.floor(i/9), c=i%9, b=box(i);
      if((rows[r]&bit)||(cols[c]&bit)||(boxes[b]&bit)) return 0;
      rows[r]|=bit; cols[c]|=bit; boxes[b]|=bit;
    }
    let count=0;
    function visit(){
      if(count>=limit)return;
      let best=-1, opts=0, min=10;
      for(let i=0;i<81;i++) if(!g[i]){
        const r=Math.floor(i/9),c=i%9,b=box(i);
        let mask=0x3FE & ~(rows[r]|cols[c]|boxes[b]), n=0;
        for(let x=mask;x;x&=x-1)n++;
        if(!n)return;
        if(n<min){min=n;best=i;opts=mask;if(n===1)break;}
      }
      if(best<0){count++;return;}
      const r=Math.floor(best/9),c=best%9,b=box(best);
      for(let m=opts;m&&count<limit;m&=m-1){
        const bit=m&-m, v=31-Math.clz32(bit);
        g[best]=v;rows[r]|=bit;cols[c]|=bit;boxes[b]|=bit;
        visit();
        g[best]=0;rows[r]^=bit;cols[c]^=bit;boxes[b]^=bit;
      }
    }
    visit(); return count;
  }

  function solvedGrid() {
    const g=Array(81).fill(0);
    function fill(){
      let best=-1, opts=[];
      for(let i=0;i<81;i++) if(!g[i]){
        const r=Math.floor(i/9),c=i%9,b=box(i), used=new Set();
        for(let k=0;k<9;k++){used.add(g[r*9+k]);used.add(g[k*9+c]);}
        const br=Math.floor(r/3)*3,bc=Math.floor(c/3)*3;
        for(let y=0;y<3;y++)for(let x=0;x<3;x++)used.add(g[(br+y)*9+bc+x]);
        const cand=[];for(let n=1;n<=9;n++)if(!used.has(n))cand.push(n);
        if(cand.length<opts.length||best<0){best=i;opts=cand;if(cand.length<=1)break;}
      }
      if(best<0)return true;
      const r=Math.floor(best/9),c=best%9,b=box(best);
      const used=new Set();
      for(let k=0;k<9;k++){used.add(g[r*9+k]);used.add(g[k*9+c]);}
      const br=Math.floor(r/3)*3,bc=Math.floor(c/3)*3;
      for(let y=0;y<3;y++)for(let x=0;x<3;x++)used.add(g[(br+y)*9+bc+x]);
      const candidates=shuffle(Array.from({length:9},(_,i)=>i+1).filter(n=>!used.has(n)));
      for(const n of candidates){g[best]=n;if(fill())return true;g[best]=0;}
      return false;
    }
    fill(); return g;
  }

  function makePuzzle(level) {
    const solution=solvedGrid(), puzzle=solution.slice();
    const target={easy:40,normal:34,hard:29}[level];
    const cells=shuffle(Array.from({length:81},(_,i)=>i));
    let clues=81;
    for(const i of cells){
      if(clues<=target)break;
      const old=puzzle[i];puzzle[i]=0;
      if(solveCount(puzzle,2)!==1)puzzle[i]=old;
      else clues--;
    }
    return { puzzle, solution, level, values:puzzle.slice(),
      notes:Array.from({length:81},()=>[]), selected: -1,
      startedAt:Date.now(), elapsed:0, errors:0, hints:0,
      completed:false, rewardClaimed:false, perfect:true };
  }

  const quests = [
    {id:"first",icon:"🌱",name:"Première archive",desc:"Terminer 1 grille",goal:1,test:s=>s.wins},
    {id:"ten",icon:"🔟",name:"L'esprit logique",desc:"Terminer 10 grilles",goal:10,test:s=>s.wins},
    {id:"fifty",icon:"🏛️",name:"Gardien des chiffres",desc:"Terminer 50 grilles",goal:50,test:s=>s.wins},
    {id:"perfect",icon:"✨",name:"Sans erreur",desc:"Réussir une grille sans erreur",goal:1,test:s=>s.perfectWins},
    {id:"expert5",icon:"💜",name:"Épreuve de l'initié",desc:"Réussir 5 grilles expertes",goal:5,test:s=>s.bestByDifficulty.hard?.wins||0},
    {id:"marathon",icon:"🔥",name:"Inépuisable",desc:"Terminer 10 grilles en une journée",goal:10,test:s=>s.dailyWins}
  ];
  const rewards = [
    {id:"scarab",icon:"🪲",name:"Scarabée des archives",desc:"Terminer 10 grilles",test:s=>s.wins>=10},
    {id:"oracle",icon:"🔮",name:"Oracle des 81 cases",desc:"Terminer 50 grilles",test:s=>s.wins>=50},
    {id:"feather",icon:"🪶",name:"Plume infaillible",desc:"Réussir une grille sans erreur ni indice",test:s=>s.perfectWins>=1}
  ];

  function refreshAchievements() {
    const s=data().stats, q=data().quests, badges=data().badges;
    quests.forEach(x=>{
      if((x.test(s)||0)>=x.goal) q[x.id]=true;
    });
    rewards.forEach(x=>{
      if(x.test(s)&&!badges.includes(x.id))badges.push(x.id);
    });
    if(s.wins>=50&&!data().titles.includes("Maître des 81 cases"))
      data().titles.push("Maître des 81 cases");
    persist();
  }

  function fmt(sec) {
    sec=Math.max(0,Math.floor(sec||0));
    return `${String(Math.floor(sec/60)).padStart(2,"0")}:${String(sec%60).padStart(2,"0")}`;
  }
  function notify(msg) {
    if(typeof showToast==="function")showToast(msg);
    else alert(msg);
  }
  function dailyAvailable() { return data().lastXpDay!==dayKey(); }
  function currentReward() {
    const g=data().current;
    return g ? Math.max(0,DAILY_XP[g.level]-(g.hints*5)) : 0;
  }
  function saveGame(){persist();}
  function startGame(level) {
    const old=data().current;
    if(old&&!old.completed&&old.values.some((v,i)=>v!==old.puzzle[i]) &&
       !confirm("Abandonner la grille en cours ?")) return;
    data().current=makePuzzle(level||"normal");
    data().stats.games++;
    saveGame(); renderGame();
  }
  function chooseCell(i) {
    const g=data().current;if(!g||g.completed||g.puzzle[i])return;
    g.selected=i;renderGame();
  }
  function enterNumber(n) {
    const g=data().current;if(!g||g.completed||g.selected<0)return;
    const i=g.selected;if(g.puzzle[i])return;
    if(g.noteMode){
      const a=g.notes[i],p=a.indexOf(n);if(p>=0)a.splice(p,1);else a.push(n);
    } else {
      g.values[i]=n;g.notes[i]=[];
      if(n!==g.solution[i]){g.errors++;g.perfect=false;}
      if(g.values.every((v,j)=>v===g.solution[j]))finishGame();
    }
    saveGame();renderGame();
  }
  function erase() {
    const g=data().current;if(!g||g.selected<0||g.completed)return;
    const i=g.selected;if(g.puzzle[i])return;
    g.values[i]=0;g.notes[i]=[];saveGame();renderGame();
  }
  function hint() {
    const g=data().current;if(!g||g.selected<0||g.completed)return;
    const i=g.selected;if(g.puzzle[i])return;
    g.values[i]=g.solution[i];g.notes[i]=[];g.hints++;g.perfect=false;
    saveGame();renderGame();
  }

   function verify() {
    const g=data().current;if(!g)return;
    const wrong=g.values.reduce((n,v,i)=>n+(v&&v!==g.solution[i]?1:0),0);
    const empty=g.values.filter(v=>!v).length;
    if(empty){notify(`${empty} case(s) restante(s).`);return;}
    if(wrong){notify(`${wrong} erreur(s) à corriger.`);return;}
    finishGame();
  }

 function showVictoryCelebration(earned) {
  // Évite plusieurs animations simultanées
  document.getElementById("sudokuVictory")?.remove();

  if (!document.getElementById("sudokuVictoryStyles")) {
    const style = document.createElement("style");
    style.id = "sudokuVictoryStyles";
    style.textContent = `
      #sudokuVictory {
        position: fixed;
        inset: 0;
        z-index: 99999;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        pointer-events: none;
        background: radial-gradient(ellipse at center,
          rgba(35,20,60,.28), rgba(8,7,18,.18), transparent 75%);
        animation: victoryFade 7s ease forwards;
      }

      .sv-message {
        position: relative;
        z-index: 3;
        text-align: center;
        padding: 34px 25px;
        max-width: 90%;
        border: 1px solid rgba(216,187,122,.65);
        border-radius: 22px;
        background: linear-gradient(145deg,
          rgba(28,22,43,.96), rgba(12,13,22,.96));
        box-shadow: 0 0 45px rgba(216,187,122,.22),
                    0 0 100px rgba(135,85,220,.2);
        animation: victoryAppear .9s cubic-bezier(.16,1,.3,1) both;
      }

      .sv-eyebrow {
        color: #d8bb7a;
        font-size: 11px;
        letter-spacing: 4px;
        margin-bottom: 12px;
      }

      .sv-title {
        color: #f0dca9;
        font-family: 'Cinzel Decorative', serif;
        font-size: clamp(38px, 9vw, 68px);
        line-height: 1.15;
        text-shadow: 0 0 15px rgba(240,220,169,.7),
                     0 0 40px rgba(216,187,122,.45);
        margin: 0 0 14px;
      }

      .sv-subtitle {
        color: #eee5d3;
        font-size: 16px;
        margin-bottom: 22px;
      }

      .sv-reward {
        color: #d8bb7a;
        font-family: 'Cinzel', serif;
        font-size: 23px;
        font-weight: bold;
        text-shadow: 0 0 15px rgba(216,187,122,.5);
      }

      .sv-close {
        pointer-events: auto;
        display: block;
        margin: 24px auto 0;
        padding: 9px 22px;
        border: 1px solid rgba(216,187,122,.5);
        border-radius: 30px;
        color: #f0dca9;
        background: rgba(216,187,122,.1);
        cursor: pointer;
        font: inherit;
      }

      .sv-firework {
        position: absolute;
        width: 5px;
        height: 5px;
        border-radius: 50%;
        left: var(--start-x);
        top: var(--start-y);
        background: var(--color);
        box-shadow: 0 0 8px var(--color);
        animation: svBurst 1.5s ease-out forwards;
      }

      @keyframes svBurst {
        0% { transform: translate(0,0) scale(1.5); opacity: 1; }
        80% { opacity: 1; }
        100% {
          transform: translate(var(--move-x),var(--move-y)) scale(0);
          opacity: 0;
        }
      }

      @keyframes victoryAppear {
        from { opacity: 0; transform: scale(.55) translateY(35px); }
        to { opacity: 1; transform: scale(1) translateY(0); }
      }

      @keyframes victoryFade {
        0%, 75% { opacity: 1; }
        100% { opacity: 0; }
      }

      @media (prefers-reduced-motion: reduce) {
        #sudokuVictory, .sv-message, .sv-firework {
          animation-duration: .01ms !important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  const overlay = document.createElement("div");
  overlay.id = "sudokuVictory";
  overlay.setAttribute("aria-live", "assertive");

  const message = document.createElement("div");
  message.className = "sv-message";
  message.innerHTML = `
    <div class="sv-eyebrow">✦ VAULT · SUDOKU ✦</div>
    <h2 class="sv-title">VICTOIRE !</h2>
    <div class="sv-subtitle">Votre esprit a triomphé.</div>
    <div class="sv-reward"></div>
    <button class="sv-close" type="button">Continuer</button>
  `;

  message.querySelector(".sv-reward").textContent =
    earned ? `✦ +${earned} XP ✦` : "✦ ARCHIVE VALIDÉE ✦";

  message.querySelector(".sv-close").addEventListener("click", () => {
    overlay.remove();
  });

  overlay.appendChild(message);

  // Quatre explosions de feu d'artifice
  const colors = ["#f0dca9", "#d8bb7a", "#b99aff", "#ffffff"];

  [
    [18, 24], [78, 20], [28, 72], [83, 68]
  ].forEach(([x, y], burstIndex) => {
    for (let i = 0; i < 22; i++) {
      const particle = document.createElement("span");
      particle.className = "sv-firework";

      const angle = (Math.PI * 2 * i) / 22;
      const distance = 65 + Math.random() * 105;

      particle.style.setProperty("--start-x", `${x}%`);
      particle.style.setProperty("--start-y", `${y}%`);
      particle.style.setProperty("--move-x", `${Math.cos(angle) * distance}px`);
      particle.style.setProperty("--move-y", `${Math.sin(angle) * distance}px`);
      particle.style.setProperty("--color", colors[(i + burstIndex) % colors.length]);
      particle.style.animationDelay = `${burstIndex * .35 + Math.random() * .25}s`;

      overlay.appendChild(particle);
    }
  });

  document.body.appendChild(overlay);

  setTimeout(() => overlay.remove(), 7500);
}
 
  async function finishGame() {
    const g=data().current;if(!g||g.completed)return;
    g.completed=true;g.elapsed=Math.floor((Date.now()-g.startedAt)/1000);
    const s=data().stats;s.wins++;s.streak++;
    s.totalSeconds+=g.elapsed;s.errors+=g.errors;s.hints+=g.hints;
    if(!s.bestTime||g.elapsed<s.bestTime)s.bestTime=g.elapsed;
    s.bestByDifficulty[g.level] ||= {wins:0,bestTime:null};
    const b=s.bestByDifficulty[g.level];b.wins++;
    if(!b.bestTime||g.elapsed<b.bestTime)b.bestTime=g.elapsed;
    if(g.perfect&&g.hints===0)s.perfectWins++;
    if(s.lastWinDay!==dayKey())s.dailyWins=0;
    s.dailyWins++;s.lastWinDay=dayKey();
    let earned=0;
    if(dailyAvailable()){
      earned=currentReward();
      state.xp=(Number(state.xp)||0)+earned;
      data().lastXpDay=dayKey();g.rewardClaimed=true;
    }
    refreshAchievements();saveGame();
    if(typeof render==="function")render();
    renderGame();
showVictoryCelebration(earned);    try {
      const api=window.VAULT_SUDOKU;
      if(api&&api.publish)await api.publish();
      if(window.VAULT_LEADERBOARD?.publish)await window.VAULT_LEADERBOARD.publish();
    } catch(e){console.warn("VAULT leaderboard sync:",e);}
  }

  function gridHTML(g) {
    return `<div class="vs-grid" role="grid" aria-label="Grille Sudoku">${g.values.map((v,i)=>{
      const fixed=!!g.puzzle[i],selected=g.selected===i;
      const wrong=v&&v!==g.solution[i];
      const same=g.selected>=0&&v&&v===g.values[g.selected];
      const notes=(g.notes[i]||[]).sort().map(n=>`<i>${n}</i>`).join("");
      return `<button class="vs-cell ${fixed?"fixed":""} ${selected?"selected":""} ${wrong?"wrong":""} ${same?"same":""} ${i%3===2&&i%9!==8?"block-right":""} ${Math.floor(i/9)%3===2&&i<72?"block-bottom":""}" data-cell="${i}" aria-label="Case ${i+1}, ${v||"vide"}">${v||`<span class="vs-notes">${notes}</span>`}</button>`;
    }).join("")}</div>`;
  }
  function renderGame() {
    const host=$("sudokuContent");if(!host)return;
    const d=data(),g=d.current,s=d.stats;
    const level=g?.level||"normal",available=dailyAvailable();
    const xp=available?(g?currentReward():DAILY_XP[level]):0;
    const questHTML=quests.map(q=>`<div class="vs-quest ${d.quests[q.id]?"unlocked":""}"><span>${q.icon}</span><div><b>${q.name}</b><small>${q.desc}</small></div><strong>${d.quests[q.id]?"✓":`${Math.min(q.test(s)||0,q.goal)}/${q.goal}`}</strong></div>`).join("");
    const badgesHTML=rewards.map(r=>`<div class="vs-badge ${d.badges.includes(r.id)?"unlocked":""}"><span>${r.icon}</span><div><b>${r.name}</b><small>${r.desc}</small></div></div>`).join("");
    const rankingHTML=`<div class="vs-ranking"><h3>🏆 Classement Sudoku</h3><p class="vs-muted">Classement séparé du classement général VAULT.</p><div id="vs-ranking-list">Chargement du classement…</div><button class="vs-btn" id="vs-refresh-rank">Actualiser</button></div>`;
    host.innerHTML=`
      <div class="vs-topline"><span>✦ LES ARCHIVES DE L'ESPRIT ✦</span><span class="vs-xp">${available?"XP DU JOUR DISPONIBLE":"XP DU JOUR RÉCUPÉRÉE"}</span></div>
      <div class="vs-layout">
        <section class="vs-main">
          <div class="vs-difficulties">${Object.keys(DAILY_XP).map(k=>`<button data-level="${k}" class="${level===k?"active":""}">${LABELS[k]} <small>${DAILY_XP[k]} XP</small></button>`).join("")}</div>
          ${g?`<div class="vs-game-head"><span>🪶 ${LABELS[level]}</span><span id="vs-timer">${fmt(g.elapsed+Math.floor((Date.now()-g.startedAt)/1000))}</span></div>${gridHTML(g)}
          <div class="vs-numbers">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-num="${n}">${n}</button>`).join("")}</div>
          <div class="vs-tools"><button id="vs-notes" class="${g.noteMode?"active":""}">🪶 Notes</button><button id="vs-erase">⌫ Effacer</button><button id="vs-hint">✧ Indice</button><button id="vs-verify">Vérifier</button></div>
          <div class="vs-bottom"><span>Récompense : <b>${available?xp+" XP":"déjà obtenue aujourd'hui"}</b></span><button id="vs-new" class="vs-btn">Nouvelle grille</button></div>
          ${g.completed?`<div class="vs-success">✦ ARCHIVE RESTAURÉE ✦<p>${g.rewardClaimed?"Récompense quotidienne attribuée.":"Aucune XP supplémentaire aujourd'hui."}</p></div>`:""}`:
          `<div class="vs-empty"><div>🪶</div><h2>Le sanctuaire vous attend</h2><p>Choisissez votre niveau et commencez une nouvelle archive.</p><button id="vs-new" class="vs-btn">Générer une grille</button></div>`}
        </section>
        <aside class="vs-side">
          <div class="vs-stat"><small>GRILLES RÉUSSIES</small><strong>${s.wins}</strong></div>
          <div class="vs-stat"><small>MEILLEUR TEMPS</small><strong>${s.bestTime?fmt(s.bestTime):"--:--"}</strong></div>
          <div class="vs-stat"><small>SANS ERREUR</small><strong>${s.perfectWins}</strong></div>
          <div class="vs-stat"><small>SÉRIE DE VICTOIRES</small><strong>${s.streak}</strong></div>
          <div class="vs-side-reward"><span>✧</span><b>${available?"Une récompense XP vous attend":"Récompense quotidienne récupérée"}</b><small>Les parties suivantes continuent de faire progresser votre rang Sudoku.</small></div>
        </aside>
      </div>
      <div class="vs-panels"><section><h3>📜 Quêtes Sudoku</h3>${questHTML}</section><section><h3>🏅 Reliques & titres Sudoku</h3>${badgesHTML}<div class="vs-title">${d.titles.length?d.titles.join(" · "):"Aucun titre débloqué pour le moment"}</div></section></div>
      ${rankingHTML}`;
    host.querySelectorAll("[data-level]").forEach(b=>b.onclick=()=>startGame(b.dataset.level));
    host.querySelectorAll("[data-cell]").forEach(b=>b.onclick=()=>chooseCell(+b.dataset.cell));
    host.querySelectorAll("[data-num]").forEach(b=>b.onclick=()=>enterNumber(+b.dataset.num));
    if($("vs-new"))$("vs-new").onclick=()=>startGame(level);
    if($("vs-erase"))$("vs-erase").onclick=erase;
    if($("vs-hint"))$("vs-hint").onclick=hint;
    if($("vs-verify"))$("vs-verify").onclick=verify;
    if($("vs-notes"))$("vs-notes").onclick=()=>{g.noteMode=!g.noteMode;renderGame();};
    if($("vs-refresh-rank"))$("vs-refresh-rank").onclick=loadRanking;
    loadRanking();
    clearInterval(timer);timer=setInterval(()=>{
      const el=$("vs-timer"),cur=data().current;
      if(el&&cur&&!cur.completed)el.textContent=fmt(cur.elapsed+Math.floor((Date.now()-cur.startedAt)/1000));
    },1000);
  }
  let timer=null;

   async function loadRanking() {
    const host=$("vs-ranking-list");if(!host)return;
    const client=window.VAULT_LEADERBOARD?.client;
    if(!client){host.textContent="Classement en attente de connexion.";return;}
    try{
      const {data:rows,error}=await client.from("vault_sudoku_leaderboard")
        .select("player_id,nickname,score,wins,best_time,perfect_wins")
        .order("score",{ascending:false}).order("best_time",{ascending:true}).limit(50);
      if(error)throw error;
      const uid=window.VAULT_LEADERBOARD?.userId;
      host.innerHTML=rows.length?rows.map((r,i)=>`<div class="vs-rank-row ${r.player_id===uid?"you":""}"><b>#${i+1}</b><span>${escapeHTML(r.nickname||"Archiviste")}</span><strong>${r.score||0} pts</strong><small>${r.wins||0} victoires</small></div>`).join(""):"Soyez le premier à inscrire votre nom.";
    }catch(e){host.textContent="Classement indisponible pour le moment.";console.warn(e);}
  }
  function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}

 
async function publish() {
  const lb = window.VAULT_LEADERBOARD;
  if (!lb?.client || !lb.userId) return;

  const s = data().stats;

  // Récupération du pseudo depuis le classement général
  const { data: player, error: profileError } = await lb.client
    .from("vault_leaderboard")
    .select("nickname")
    .eq("player_id", lb.userId)
    .maybeSingle();

  if (profileError) throw profileError;

  const nickname = (
    player?.nickname ||
    state.profileName ||
    localStorage.getItem("vault_leaderboard_nickname") ||
    "Archiviste"
  ).slice(0, 24);

  const score =
    s.wins * 100 +
    s.perfectWins * 40 +
    (s.bestByDifficulty.hard?.wins || 0) * 25;

  const best = s.bestTime || null;

  const { error } = await lb.client
    .from("vault_sudoku_leaderboard")
    .upsert({
      player_id: lb.userId,
      nickname,
      score,
      wins: s.wins,
      best_time: best,
      perfect_wins: s.perfectWins,
      games: s.games,
      updated_at: new Date().toISOString()
    }, { onConflict: "player_id" });

  if (error) throw error;
}



  function attachProfile() {
    const profile=$("profileView");if(!profile)return;
    let panel=$("vaultSudokuProfile");
    if(!panel){panel=document.createElement("section");panel.id="vaultSudokuProfile";panel.className="vs-profile-panel";profile.appendChild(panel);}
    const d=data(),s=d.stats;
    const html=`<h3>🪶 Héritage Sudoku</h3><div class="vs-profile-stats"><span><b>${s.wins}</b> grilles</span><span><b>${s.perfectWins}</b> parfaites</span><span><b>${s.bestTime?fmt(s.bestTime):"--:--"}</b> record</span></div><p><b>Reliques :</b> ${d.badges.length?d.badges.map(id=>rewards.find(r=>r.id===id)?.icon||"✦").join(" "):"À découvrir"}</p><p><b>Titres :</b> ${d.titles.join(" · ")||"Aucun"}</p>`;
    if(panel.innerHTML!==html) panel.innerHTML=html;
  }

  function init() {
    const view=$("sudokuView");
    if(!view||!$("sudokuContent"))return;
    const originalGo=window.go;
    if(typeof originalGo==="function"&&!window.__vaultSudokuGoWrapped){
      window.go=function(tab){originalGo.apply(this,arguments);if(tab==="sudoku")setTimeout(renderGame,0);if(tab==="profile")setTimeout(attachProfile,0);};
      window.__vaultSudokuGoWrapped=true;
    }
    document.addEventListener("keydown",e=>{
      if(!$("sudokuView")?.classList.contains("active"))return;
      if(/^[1-9]$/.test(e.key)){enterNumber(+e.key);}
      else if(e.key==="Backspace"||e.key==="Delete")erase();
      else if(e.key.startsWith("Arrow")){
        const g=data().current;if(!g||g.selected<0)return;
        let i=g.selected,r=Math.floor(i/9),c=i%9;
        if(e.key==="ArrowLeft")c=(c+8)%9;
        if(e.key==="ArrowRight")c=(c+1)%9;
        if(e.key==="ArrowUp")r=(r+8)%9;
        if(e.key==="ArrowDown")r=(r+1)%9;
        let next=r*9+c;if(g.puzzle[next])return;chooseCell(next);
      }
    });
    const observer=new MutationObserver(()=>{if($("profileView")?.classList.contains("active"))attachProfile();});
    observer.observe(document.body,{childList:true,subtree:true});
    renderGame();attachProfile();
    window.VAULT_SUDOKU={publish,refresh:renderGame,stats:()=>data().stats};
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);
  else init();
})();


/* =========================================
   VAULT — TEMPLE DES ORBES - ZUMA
   MOTEUR V1
========================================= */

(() => {
  const host = document.getElementById("orbsContent");
  if (!host) return;

  const W = 1200, H = 620;
const CENTER = { x: 600, y: 330 };
const SPACING = 29;
const RADIUS = 15;

  const COLORS = [
    "#e85c76",
    "#56b9e8",
    "#a47be8",
    "#e9b64e",
    "#64cf9b",
    "#e987c9"
  ];

 let canvas, ctx, raf = null;
let balls = [], shots = [], effects = [];

let level = 1;
let score = 0;
let best = 0;

let angle = -Math.PI / 2;
let ammo = 0, nextAmmo = 1;
let speed = 42;
let running = false;
let lastTime = 0;
let message = "";
let combo = 0;
let recoilDistance = 0;

const BEST_KEY = "vault_orbs_best_v1";
 const MAX_LEVEL_KEY = "vault_orbs_max_level_v1";

try {
  best = Number(localStorage.getItem(BEST_KEY)) || 0;
} catch(e) {}

  const waypoints = [
  [-40,310],
  [53,110],
  [293,55],
  [573,65],
  [920,85],
  [1133,220],
  [1100,430],
  [920,555],
  [627,580],
  [333,535],
  [140,410],
  [167,245],
  [347,145],
  [600,135],
  [833,195],
  [980,320],
  [907,455],
  [693,500],
  [487,445],
  [380,345],
  [467,260],
  [600,245]
];

  // Création d'un parcours fluide
  function buildPath() {
    const points = [];

    for (let i = 0; i < waypoints.length - 1; i++) {
      const p0 = waypoints[Math.max(0,i-1)];
      const p1 = waypoints[i];
      const p2 = waypoints[i+1];
      const p3 = waypoints[Math.min(waypoints.length-1,i+2)];

      for (let j = 0; j <= 12; j++) {
        const t = j / 12;
        const t2 = t*t;
        const t3 = t2*t;

        const x = .5 * (
          2*p1[0] +
          (-p0[0]+p2[0])*t +
          (2*p0[0]-5*p1[0]+4*p2[0]-p3[0])*t2 +
          (-p0[0]+3*p1[0]-3*p2[0]+p3[0])*t3
        );

        const y = .5 * (
          2*p1[1] +
          (-p0[1]+p2[1])*t +
          (2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*t2 +
          (-p0[1]+3*p1[1]-3*p2[1]+p3[1])*t3
        );

        points.push({x,y});
      }
    }

    const lengths = [0];

    for (let i=1;i<points.length;i++) {
      const dx=points[i].x-points[i-1].x;
      const dy=points[i].y-points[i-1].y;
      lengths.push(lengths[i-1]+Math.hypot(dx,dy));
    }

    return {points,lengths,total:lengths[lengths.length-1]};
  }

  const path = buildPath();

  function pointAt(distance) {
    distance = Math.max(0,Math.min(path.total,distance));

    let lo=0, hi=path.lengths.length-1;

    while(lo<hi) {
      const mid=Math.floor((lo+hi)/2);
      if(path.lengths[mid]<distance)lo=mid+1;
      else hi=mid;
    }

    const i=Math.max(1,lo);
    const a=path.points[i-1];
    const b=path.points[i];
    const span=path.lengths[i]-path.lengths[i-1];
    const t=span?(distance-path.lengths[i-1])/span:0;

    return {
      x:a.x+(b.x-a.x)*t,
      y:a.y+(b.y-a.y)*t
    };
  }

  function randomColor() {
    return Math.floor(Math.random()*Math.min(4+Math.floor(level/3),COLORS.length));
  }

 function randomPathColor() {
  const available = [...new Set(balls.map(b => b.color))];

  if (available.length === 0) {
    return randomColor();
  }

  return available[Math.floor(Math.random() * available.length)];
}
 
  function updateHud() {
    const el=id=>document.getElementById(id);
    if(el("orbsLevel"))el("orbsLevel").textContent=level;
    if(el("orbsScore"))el("orbsScore").textContent=score;
    if(el("orbsBest"))el("orbsBest").textContent=best;
    if(el("orbsAmmo"))el("orbsAmmo").textContent="●";
    if(el("orbsAmmo"))el("orbsAmmo").style.color=COLORS[ammo];
    if(el("orbsNextAmmo")) {
      el("orbsNextAmmo").textContent="●";
      el("orbsNextAmmo").style.color=COLORS[nextAmmo];
    }
  }

  function makeInterface() {
    host.innerHTML = `
      <div class="orbs-game">

        <div class="orbs-hud">
          <div class="orbs-hud-item">
            <small>NIVEAU</small>
            <strong id="orbsLevel">1</strong>
          </div>
          <div class="orbs-hud-item">
            <small>SCORE</small>
            <strong id="orbsScore">0</strong>
          </div>
          <div class="orbs-hud-item">
            <small>RECORD</small>
            <strong id="orbsBest">0</strong>
          </div>
        </div>

<canvas id="orbsCanvas" width="1200" height="620"></canvas>
        <div class="orbs-controls">
  <button id="orbsSwap">⇄ ÉCHANGER</button>
  <button id="orbsPause">Ⅱ PAUSE</button>
  <button id="orbsFullscreen">⛶ PLEIN ÉCRAN</button>
  <button id="orbsExit">QUITTER</button>
</div>

        <div class="orbs-help">
          Visez en déplaçant votre doigt ou votre souris.
          Touchez le sanctuaire pour tirer.
          Assemblez au moins 3 orbes identiques.
        </div>

        <div class="orbs-controls">
          <span style="color:#bda77b;font-size:11px">
            ORBE SUIVANTE :
            <strong id="orbsNextAmmo">●</strong>
          </span>
        </div>

        <div id="orbsMessage" class="orbs-message">
          PROTÉGEZ LE SANCTUAIRE
        </div>

      </div>
    `;

    canvas=document.getElementById("orbsCanvas");
    ctx=canvas.getContext("2d");

    canvas.addEventListener("pointermove",aim);
    canvas.addEventListener("pointerdown",e=>{
      e.preventDefault();
      aim(e);
      if(running)fire();
    });

    document.getElementById("orbsSwap").onclick=swapAmmo;
  
const fullscreenBtn = document.getElementById("orbsFullscreen");

fullscreenBtn.onclick = async () => {
  const game = host.querySelector(".orbs-game");

  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
      return;
    }

    if (game.requestFullscreen) {
      await game.requestFullscreen();
    } else if (game.webkitRequestFullscreen) {
      game.webkitRequestFullscreen();
    } else {
      fullscreenBtn.textContent = "PIVOTER LE TÉLÉPHONE";
      return;
    }

    try {
      if (screen.orientation?.lock) {
        await screen.orientation.lock("landscape");
      }
    } catch (e) {
      // Le navigateur peut refuser le verrouillage
    }

  } catch (e) {
    console.warn("Plein écran indisponible :", e);
    fullscreenBtn.textContent = "PLEIN ÉCRAN INDISPONIBLE";
  }
};

document.addEventListener("fullscreenchange", () => {
  fullscreenBtn.textContent = document.fullscreenElement
    ? "⛶ QUITTER PLEIN ÉCRAN"
    : "⛶ PLEIN ÉCRAN";
});


document.addEventListener("fullscreenchange", () => {
  if (!document.fullscreenElement && fullscreenBtn.isConnected) {
    fullscreenBtn.textContent = "⛶ PLEIN ÉCRAN";
  }
});

    document.getElementById("orbsPause").onclick=()=>{
      if(!running)return;
      running=false;
      document.getElementById("orbsPause").textContent="▶ REPRENDRE";
      document.getElementById("orbsMessage").textContent="PAUSE";
      document.getElementById("orbsPause").onclick=resume;
      draw();
    };

    document.getElementById("orbsExit").onclick=()=>{
      stopGame();
      host.innerHTML=`
        <div class="orbs-intro">
          <div class="orbs-emblem">✺</div>
          <h2>Le sanctuaire vous attend</h2>
          <p>Reprenez votre aventure dans le Temple des Orbes.</p>
          <button id="orbsStart">ENTRER DANS LE TEMPLE</button>
        </div>`;
      document.getElementById("orbsStart").onclick=()=>startLevel(1);
    };

    updateHud();
  }

  function aim(e) {
  const rect = canvas.getBoundingClientRect();

  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;

  const x = (e.clientX - rect.left) * scaleX;
  const y = (e.clientY - rect.top) * scaleY;

  angle = Math.atan2(
    y - CENTER.y,
    x - CENTER.x
  );
}

  function startLevel(n) {
   const oldNextButton = document.getElementById("orbsNextLevel");
if (oldNextButton) oldNextButton.remove();
    level=n;
   // Enregistrer le niveau maximum atteint
try {
  const maxReached = Number(localStorage.getItem(MAX_LEVEL_KEY)) || 0;

  if (level > maxReached) {
    localStorage.setItem(MAX_LEVEL_KEY, String(level));
  }
} catch(e) {}
    speed=42+(level-1)*7;
    const count=15+(level-1)*3;

    balls=[];
    shots=[];
    combo=0;
    recoilDistance=0;

    for(let i=0;i<count;i++) {
const p=-i*SPACING;
  balls.push({
    p,
    visualP:p,
    color:randomColor()
  });
}

    ammo=randomPathColor();
nextAmmo=randomPathColor();
    message="";
    running=true;
    lastTime=0;

// Ne reconstruire l'interface que si elle n'existe pas
if (!canvas || !canvas.isConnected) {
  makeInterface();
}

updateHud();

    if(raf)cancelAnimationFrame(raf);
    raf=requestAnimationFrame(loop);
  }

  function fire() {
  const shotColor = ammo;

  shots.push({
    x: CENTER.x + Math.cos(angle) * 44,
    y: CENTER.y + Math.sin(angle) * 44,
    vx: Math.cos(angle) * 570,
    vy: Math.sin(angle) * 570,
    color: shotColor
  });

  ammo = nextAmmo;
nextAmmo = randomPathColor();
  updateHud();
}

  function swapAmmo() {
    const temp=ammo;
    ammo=nextAmmo;
    nextAmmo=temp;
    updateHud();
  }

  


function resolveMatches(index) {
  if(index<0 || index>=balls.length) return;

  let start=index;
  let end=index;

  const color=balls[index].color;

  while(start>0 && balls[start-1].color===color) start--;
  while(end<balls.length-1 && balls[end+1].color===color) end++;

  const count=end-start+1;

  if(count<3) return;

  // Position moyenne du groupe
  let centerX=0;
  let centerY=0;

  for(let i=start;i<=end;i++) {
    const pos=pointAt(balls[i].visualP);
    centerX+=pos.x;
    centerY+=pos.y;
  }

  centerX/=count;
  centerY/=count;

  // Particules réparties sur les orbes
  for(let i=start;i<=end;i++) {
    const pos=pointAt(balls[i].visualP);

    for(let j=0;j<5;j++) {
      const a=Math.random()*Math.PI*2;
      const velocity=45+Math.random()*110;

      effects.push({
        type:"particle",
        x:pos.x,
        y:pos.y,
        vx:Math.cos(a)*velocity,
        vy:Math.sin(a)*velocity,
        life:.4+Math.random()*.25,
        max:.65,
        color:COLORS[color],
        size:2+Math.random()*4
      });
    }
  }

  // Effet visuel du combo
  combo++;

  effects.push({
    type:"combo",
    x:centerX,
    y:centerY,
    life:.75,
    max:.75,
    count
  });

  // Suppression du groupe
  balls.splice(start,count);
 // Recul de la chaîne après une destruction
recoilDistance = Math.max(
  recoilDistance,
  count * SPACING * 0.2
);
 // Garder uniquement des couleurs présentes sur le parcours
if (balls.length > 0) {
  const available = new Set(balls.map(b => b.color));

  if (!available.has(ammo)) {
    ammo = randomPathColor();
  }

  if (!available.has(nextAmmo)) {
    nextAmmo = randomPathColor();
  }
}

  // Récompense
  score+=count*10;

  if(count>=4) score+=20;
  if(count>=5) score+=50;

  updateHud();

  // Les orbes restantes se rapprochent naturellement
  // grâce à l'interpolation de la fonction update().

  // Réaction en chaîne
  if(start>0 && start<balls.length) {
    if(balls[start-1].color===balls[start].color) {
      resolveMatches(start-1);
    }
  }
}

function insertBall(shot,index) {
  if(index<0 || index>=balls.length) return;

  // La nouvelle bille prend la place de la bille touchée
  const p=balls[index].p;
  const visualP=balls[index].visualP;

  // Décaler les billes suivantes
  for(let i=index;i<balls.length;i++) {
    balls[i].p+=SPACING;
  }

  // Insérer la bille tirée
  balls.splice(index,0,{
    p,
    visualP,
    color:shot.color
  });

  const impact=pointAt(visualP);

  for(let i=0;i<9;i++) {
    const a=Math.random()*Math.PI*2;
    const velocity=40+Math.random()*110;

    effects.push({
      type:"particle",
      x:impact.x,
      y:impact.y,
      vx:Math.cos(a)*velocity,
      vy:Math.sin(a)*velocity,
      life:.4+Math.random()*.3,
      max:.7,
      color:COLORS[shot.color],
      size:2+Math.random()*4
    });
  }

  resolveMatches(index);
}


 



function update(dt) {

  // Mouvement de la chaîne avec recul après destruction
  for(let i=0;i<balls.length;i++) {
    const b=balls[i];

    if(i===0) {
      if(recoilDistance>0) {
        const step=Math.min(recoilDistance,speed*dt*2.2);
        b.p-=step;
        recoilDistance-=step;
      } else {
        b.p+=speed*dt;
      }
    } else {
      b.p=balls[i-1].p-SPACING;
    }

    // Rapprochement visuel progressif
    const visual=b.visualP ?? b.p;
    b.visualP=visual+(b.p-visual)*Math.min(1,dt*12);
  }

  if(balls.length && balls[0].p>=path.total) {
    endGame(false);
    return;
  }

  // Déplacement des tirs — collision avec la bille la plus proche
for(let i=shots.length-1;i>=0;i--) {
  const s=shots[i];

  s.x+=s.vx*dt;
  s.y+=s.vy*dt;

  let hit=-1;
  let minDistance=Infinity;

  for(let j=0;j<balls.length;j++) {
    const pos=pointAt(balls[j].visualP);
    const distance=Math.hypot(s.x-pos.x,s.y-pos.y);

    if(distance<RADIUS*2+5 && distance<minDistance) {
      minDistance=distance;
      hit=j;
    }
  }

  if(hit>=0) {
    insertBall(s,hit);
    shots.splice(i,1);
    continue;
  }

  if(s.x<-30||s.x>W+30||s.y<-30||s.y>H+30) {
    shots.splice(i,1);
  }
}

  // Particules et effets
  for(let i=effects.length-1;i>=0;i--) {
    const e=effects[i];

    e.life-=dt;

    if(e.type==="particle") {
      e.x+=e.vx*dt;
      e.y+=e.vy*dt;

      const friction=Math.pow(.08,dt);
      e.vx*=friction;
      e.vy*=friction;
    }

    if(e.life<=0) {
      effects.splice(i,1);
    }
  }

  if(balls.length===0 && shots.length===0) {
    endGame(true);
  }
}

 
function drawBackground() {
  ctx.save();

  // Fond profond du temple
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#171222");
  bg.addColorStop(.45, "#100d19");
  bg.addColorStop(1, "#080910");

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Lumière mystique centrale
  const glow = ctx.createRadialGradient(600, 310, 30, 600, 310, 650);
glow.addColorStop(0, "rgba(120,75,160,.25)");
glow.addColorStop(.55, "rgba(75,45,110,.10)");
glow.addColorStop(1, "rgba(0,0,0,0)");

  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // Dalles de pierre
  const tileW = 90;
  const tileH = 70;

  for (let y = 0; y < H; y += tileH) {
    for (let x = 0; x < W; x += tileW) {
      const offset = (Math.floor(y / tileH) % 2) * 22;

      ctx.fillStyle = ((Math.floor(x / tileW) + Math.floor(y / tileH)) % 2 === 0)
        ? "rgba(130,100,150,.035)"
        : "rgba(0,0,0,.10)";

      ctx.fillRect(x + offset, y, tileW, tileH);

      ctx.strokeStyle = "rgba(211,180,125,.055)";
      ctx.lineWidth = 1;
      ctx.strokeRect(x + offset, y, tileW, tileH);
    }
  }

  // Gravures décoratives sur les dalles
  ctx.strokeStyle = "rgba(198,165,111,.10)";
  ctx.lineWidth = 1;

  for (let x = 70; x < W; x += 180) {
    for (let y = 65; y < H; y += 140) {
      ctx.beginPath();
      ctx.moveTo(x - 9, y);
      ctx.lineTo(x, y - 9);
      ctx.lineTo(x + 9, y);
      ctx.lineTo(x, y + 9);
      ctx.closePath();
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(x, y, 15, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  // Colonnes latérales
  function pillar(x, y) {
    const grad = ctx.createLinearGradient(x, 0, x + 34, 0);
    grad.addColorStop(0, "#21192b");
    grad.addColorStop(.35, "#55405e");
    grad.addColorStop(.65, "#2a2035");
    grad.addColorStop(1, "#100d18");

    ctx.fillStyle = grad;
    ctx.fillRect(x, y, 34, 112);

    ctx.strokeStyle = "rgba(224,190,126,.45)";
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, 34, 112);

    // Chapiteau
    ctx.fillStyle = "#73583d";
    ctx.fillRect(x - 7, y - 7, 48, 9);
    ctx.fillRect(x - 7, y + 108, 48, 9);

    ctx.strokeStyle = "rgba(255,221,157,.45)";
    ctx.lineWidth = 1;
    ctx.strokeRect(x - 7, y - 7, 48, 9);
    ctx.strokeRect(x - 7, y + 108, 48, 9);

    // Rune centrale
    ctx.strokeStyle = "rgba(207,174,113,.45)";
    ctx.beginPath();
    ctx.moveTo(x + 17, y + 29);
    ctx.lineTo(x + 25, y + 56);
    ctx.lineTo(x + 17, y + 83);
    ctx.lineTo(x + 9, y + 56);
    ctx.closePath();
    ctx.stroke();
  }

  [55, 245, 435].forEach(y => {
  pillar(24, y);
  pillar(1142, y);
});

  // Bordure extérieure
  ctx.strokeStyle = "rgba(190,145,85,.65)";
  ctx.lineWidth = 3;
  ctx.strokeRect(12, 12, W - 24, H - 24);

  ctx.strokeStyle = "rgba(238,207,147,.22)";
  ctx.lineWidth = 1;
  ctx.strokeRect(19, 19, W - 38, H - 38);

  // Ornements des quatre coins
  const corners = [
    [30, 30, 1, 1],
    [W - 30, 30, -1, 1],
    [30, H - 30, 1, -1],
    [W - 30, H - 30, -1, -1]
  ];

  corners.forEach(([x, y, sx, sy]) => {
    ctx.strokeStyle = "#d8b779";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, y + sy * 35);
    ctx.lineTo(x, y);
    ctx.lineTo(x + sx * 35, y);
    ctx.stroke();

    ctx.fillStyle = "#e7c77f";
    ctx.beginPath();
    ctx.arc(x, y, 3, 0, Math.PI * 2);
    ctx.fill();
  });

  // Poussières mystiques
  for (let i = 0; i < 75; i++) {
    const x = (i * 127 + 43) % W;
    const y = (i * 83 + 19) % H;

    ctx.globalAlpha = .15 + (i % 5) * .07;
    ctx.fillStyle = i % 4 === 0 ? "#e8c77d" : "#b99bd5";

    ctx.beginPath();
    ctx.arc(x, y, i % 3 === 0 ? 2 : 1, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.globalAlpha = 1;
  ctx.restore();
}


 

function drawPath() {
  ctx.save();

  ctx.beginPath();

  path.points.forEach((p, i) => {
    if (i === 0) ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  });

  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // Ombre profonde sous le parcours
  ctx.shadowColor = "#000000";
  ctx.shadowBlur = 24;
  ctx.strokeStyle = "#050409";
  ctx.lineWidth = 66;
  ctx.stroke();
  ctx.shadowBlur = 0;

  // Bordure métallique extérieure
  ctx.strokeStyle = "#6d513b";
  ctx.lineWidth = 58;
  ctx.stroke();

  // Filet doré extérieur
  ctx.strokeStyle = "#c69b5c";
  ctx.lineWidth = 51;
  ctx.stroke();

  // Pierre centrale
  const stone = ctx.createLinearGradient(0, 0, W, H);
  stone.addColorStop(0, "#51405a");
  stone.addColorStop(.5, "#30263b");
  stone.addColorStop(1, "#191321");

  ctx.strokeStyle = stone;
  ctx.lineWidth = 45;
  ctx.stroke();

  // Relief intérieur
  ctx.strokeStyle = "rgba(232,198,139,.25)";
  ctx.lineWidth = 35;
  ctx.stroke();

  // Ligne gravée centrale
  ctx.strokeStyle = "rgba(238,207,147,.65)";
  ctx.lineWidth = 2;
  ctx.setLineDash([3, 12]);
  ctx.stroke();
  ctx.setLineDash([]);

  // Petits ornements le long du chemin
  for (let i = 2; i < path.points.length - 2; i += 3) {
    const p = path.points[i];

    ctx.fillStyle = "rgba(226,190,126,.6)";
    ctx.beginPath();
    ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Entrée du temple
  const start = path.points[0];

  const entryGlow = ctx.createRadialGradient(
    start.x, start.y, 2,
    start.x, start.y, 36
  );

  entryGlow.addColorStop(0, "#ffe8a8");
  entryGlow.addColorStop(.35, "#c99b54");
  entryGlow.addColorStop(1, "rgba(201,155,84,0)");

  ctx.fillStyle = entryGlow;
  ctx.beginPath();
  ctx.arc(start.x, start.y, 36, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#24192b";
  ctx.strokeStyle = "#e7c77f";
  ctx.lineWidth = 5;

  ctx.beginPath();
  ctx.arc(start.x, start.y, 23, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = "#fff0bd";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(start.x, start.y, 16, 0, Math.PI * 2);
  ctx.stroke();

  // Sanctuaire final
  const end = path.points[path.points.length - 1];

  const sanctuaryGlow = ctx.createRadialGradient(
    end.x, end.y, 2,
    end.x, end.y, 55
  );

  sanctuaryGlow.addColorStop(0, "#ffb7bd");
  sanctuaryGlow.addColorStop(.3, "#c94e75");
  sanctuaryGlow.addColorStop(1, "rgba(201,78,117,0)");

  ctx.fillStyle = sanctuaryGlow;
  ctx.beginPath();
  ctx.arc(end.x, end.y, 55, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#241323";
  ctx.strokeStyle = "#f0c77e";
  ctx.lineWidth = 5;

  ctx.beginPath();
  ctx.arc(end.x, end.y, 27, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = "#ffb4c0";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(end.x, end.y, 18, 0, Math.PI * 2);
  ctx.stroke();

  // Symbole du sanctuaire
  ctx.fillStyle = "#ffb8c5";
  ctx.beginPath();
  ctx.moveTo(end.x, end.y - 11);
  ctx.lineTo(end.x + 8, end.y);
  ctx.lineTo(end.x, end.y + 11);
  ctx.lineTo(end.x - 8, end.y);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}


function drawOrb(x,y,color,r=RADIUS) {
  const grad=ctx.createRadialGradient(
    x-r*.35,y-r*.4,1,x,y,r
  );

  grad.addColorStop(0,"#ffffff");
  grad.addColorStop(.2,COLORS[color]);
  grad.addColorStop(1,"#17101e");

  ctx.shadowColor=COLORS[color];
  ctx.shadowBlur=17;
  ctx.fillStyle=grad;

  ctx.beginPath();
  ctx.arc(x,y,r,0,Math.PI*2);
  ctx.fill();

  ctx.shadowBlur=0;
  ctx.strokeStyle="#ffffffbb";
  ctx.lineWidth=2;
  ctx.stroke();

  // Reflet lumineux
  ctx.fillStyle="#ffffff88";
  ctx.beginPath();
  ctx.arc(x-r*.3,y-r*.35,r*.2,0,Math.PI*2);
  ctx.fill();
}

function drawLauncher() {
  // Halo du sanctuaire
  const halo=ctx.createRadialGradient(
    CENTER.x,CENTER.y,8,CENTER.x,CENTER.y,115
  );

  halo.addColorStop(0,"#d7ad6544");
  halo.addColorStop(1,"#a77bd900");

  ctx.fillStyle=halo;
  ctx.beginPath();
  ctx.arc(CENTER.x,CENTER.y,115,0,Math.PI*2);
  ctx.fill();

  // Base du lanceur
  ctx.fillStyle="#19121f";
  ctx.strokeStyle="#d2ae6c";
  ctx.lineWidth=6;

  ctx.beginPath();
  ctx.arc(CENTER.x,CENTER.y,43,0,Math.PI*2);
  ctx.fill();
  ctx.stroke();

  // Canon rotatif
  ctx.save();
  ctx.translate(CENTER.x,CENTER.y);
  ctx.rotate(angle);

  ctx.fillStyle="#d0aa67";
  ctx.strokeStyle="#fff0bd";
  ctx.lineWidth=3;

  ctx.beginPath();
  ctx.roundRect(0,-13,62,26,7);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle="#382444";
  ctx.beginPath();
  ctx.arc(53,0,11,0,Math.PI*2);
  ctx.fill();

  ctx.restore();

  // Centre du lanceur
  ctx.fillStyle="#e7c77f";
  ctx.beginPath();
  ctx.arc(CENTER.x,CENTER.y,23,0,Math.PI*2);
  ctx.fill();

  ctx.strokeStyle="#fff1c4";
  ctx.lineWidth=3;
  ctx.stroke();

  drawOrb(CENTER.x,CENTER.y,ammo,15);
}

function draw() {
  drawBackground();
  drawPath();

  // Orbes du parcours
  balls.forEach(b=>{
    const visual=b.visualP ?? b.p;
    if(visual<0 || visual>path.total) return;

    const p=pointAt(visual);
    drawOrb(p.x,p.y,b.color);
  });

  // Projectiles
  shots.forEach(s=>drawOrb(s.x,s.y,s.color,13));

  // Effets visuels
  effects.forEach(e=>{
    const progress=1-e.life/e.max;

    ctx.save();
    ctx.globalAlpha=Math.max(0,e.life/e.max);

    if(e.type==="particle") {
      ctx.fillStyle=e.color;
      ctx.shadowColor=e.color;
      ctx.shadowBlur=14;

      ctx.beginPath();
      ctx.arc(
        e.x,e.y,
        e.size*(1-progress*.6),
        0,Math.PI*2
      );
      ctx.fill();
    }

    if(e.type==="combo") {
      const radius=25+progress*85;

      ctx.strokeStyle="#f5d28a";
      ctx.lineWidth=4*(1-progress)+1;
      ctx.shadowColor="#f5d28a";
      ctx.shadowBlur=22;

      ctx.beginPath();
      ctx.arc(e.x,e.y,radius,0,Math.PI*2);
      ctx.stroke();

      ctx.textAlign="center";
      ctx.fillStyle="#ffe5a7";
      ctx.font="bold 24px Cinzel,serif";

      ctx.fillText(
        e.count>=4?"COMBO ×"+e.count:"+"+e.count*10,
        e.x,
        e.y-30-progress*35
      );
    }

    if(e.type==="impact") {
      ctx.strokeStyle="#fff0b0";
      ctx.lineWidth=4;
      ctx.shadowColor="#fff0b0";
      ctx.shadowBlur=18;

      ctx.beginPath();
      ctx.arc(e.x,e.y,12+progress*25,0,Math.PI*2);
      ctx.stroke();
    }

    ctx.restore();
  });

  drawLauncher();

  // Fin de partie
  if(!running && message) {
    ctx.fillStyle="#090711bb";
    ctx.fillRect(0,0,W,H);

    ctx.textAlign="center";
    ctx.fillStyle="#f0d9a4";
    ctx.font="bold 34px Cinzel,serif";
    ctx.fillText(message,W/2,H/2-12);

    ctx.fillStyle="#ffffffcc";
    ctx.font="18px sans-serif";
    ctx.fillText(
      balls.length===0
        ?"Le sanctuaire est protégé !"
        :"La chaîne a atteint le sanctuaire.",
      W/2,H/2+27
    );
  }
}


  function loop(timestamp) {
    if(!running)return;

    if(!lastTime)lastTime=timestamp;
    const dt=Math.min((timestamp-lastTime)/1000,.04);
    lastTime=timestamp;

    update(dt);
    draw();

    if(running)raf=requestAnimationFrame(loop);
  }

  function endGame(won) {
    running=false;
    message=won?"SANCTUAIRE PROTÉGÉ":"LE SANCTUAIRE EST PERDU";

    draw();

    const msg=document.getElementById("orbsMessage");
    if(msg)msg.textContent=won?"NIVEAU TERMINÉ !":"PARTIE TERMINÉE";

    const controls=document.querySelector(".orbs-controls");

    if(controls) {
      const button=document.createElement("button");
button.id="orbsNextLevel";
button.textContent=won?"NIVEAU SUIVANT →":"RÉESSAYER";
      button.onclick=()=>{
        startLevel(won?level+1:level);
      };
      controls.prepend(button);
    }

    if(raf)cancelAnimationFrame(raf);
    raf=null;
  }

  function resume() {
    if(running)return;
    running=true;
    lastTime=0;

    const btn=document.getElementById("orbsPause");
    if(btn) {
      btn.textContent="Ⅱ PAUSE";
      btn.onclick=()=>{
        running=false;
        btn.textContent="▶ REPRENDRE";
        btn.onclick=resume;
        document.getElementById("orbsMessage").textContent="PAUSE";
        draw();
      };
    }

    raf=requestAnimationFrame(loop);
    document.getElementById("orbsMessage").textContent="PROTÉGEZ LE SANCTUAIRE";
  }

  function stopGame() {
    running=false;
    if(raf)cancelAnimationFrame(raf);
    raf=null;
  }

  // Premier bouton de démarrage
  const start=document.getElementById("orbsStart");
  if(start)start.onclick=()=>startLevel(1);

})();
