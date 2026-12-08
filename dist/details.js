export const details={
skin:"The skin is the body's external barrier. It limits water loss, helps regulate temperature and contains sensory endings that respond to touch, pressure and temperature.",
heart:"A four-chambered muscular pump in the mediastinum. The right side sends blood to the lungs; the left side sends it through the aorta to the body.",
aorta:"The largest artery carries blood from the left ventricle. Its ascending portion, arch and descending portions deliver blood to the body through branching arteries.",
"coronary-arteries":"Branches of the ascending aorta that supply oxygenated blood to the heart muscle itself, rather than to the heart chambers.",
"cardiac-veins":"Most cardiac veins drain the heart muscle into the coronary sinus, which empties into the right atrium.",
"pulmonary-arteries":"Carry oxygen-poor blood from the right ventricle, via the pulmonary trunk, to the lungs.",
"pulmonary-veins":"Return oxygen-rich blood from the lungs to the left atrium of the heart.",
"inferior-vena-cava":"Returns venous blood from most structures below the diaphragm to the right atrium.",
"superior-vena-cava":"Returns venous blood from much of the head, neck, upper limbs and thorax to the right atrium.",
"hepatic-portal-vein":"Carries blood from the digestive organs and spleen to the liver, where absorbed nutrients can be processed before the blood rejoins systemic circulation.",
"lung-left":"The left lung normally has two lobes. Its anterior border has an indentation, the cardiac notch, that accommodates the heart.",
"lung-right":"The right lung normally has three lobes. Its airways conduct air to alveoli, where oxygen and carbon dioxide are exchanged with the blood.",
trachea:"An airway supported by C-shaped cartilage rings. It extends from the larynx and divides into the right and left main bronchi.",
bronchi:"The main bronchi enter the lungs and divide into smaller airways. The right main bronchus is generally wider and more vertical than the left.",
larynx:"Connects the pharynx to the trachea. It houses the vocal folds and helps protect the lower airway during swallowing.",
diaphragm:"A domed skeletal muscle separating the thorax from the abdomen. When it contracts, it descends and increases thoracic volume during inhalation.",
brain:"The cerebrum makes up most of the brain. Its two hemispheres support conscious sensation and movement, language, memory and other higher functions.",
brainstem:"The midbrain, pons and medulla connect the brain with the spinal cord. The brainstem relays signals and helps regulate breathing and cardiovascular functions.",
cerebellum:"Lies behind the brainstem and beneath the cerebral hemispheres. It coordinates movement, balance and motor learning rather than initiating voluntary movement.",
"spinal-cord":"Carries signals between the brain and body and mediates spinal reflexes. In adults it usually ends near the L1–L2 vertebral level, above the lower nerve roots.",
"cerebrum-deep-structures":"A grouped view of deep cerebral structures. The corpus callosum connects the hemispheres, the thalamus relays signals, and the basal nuclei participate in movement control.",
pharynx:"A muscular passage behind the nose and mouth. It directs air toward the larynx and swallowed material toward the esophagus.",
esophagus:"A muscular tube connecting the pharynx to the stomach. Peristaltic contractions move swallowed material through it.",
stomach:"A muscular organ between the esophagus and small intestine. It stores and mixes food, and its acid and enzymes begin substantial protein digestion.",
liver:"A large organ under the diaphragm, mainly on the body's right. It processes absorbed nutrients, produces bile and synthesizes many proteins in blood plasma.",
gallbladder:"The gallbladder stores and concentrates bile made by the liver. Bile flows through ducts to the first part of the small intestine.",
pancreas:"Sits mostly behind the stomach. Its exocrine cells release digestive enzymes and bicarbonate; its endocrine islets release hormones including insulin and glucagon.",
"small-intestine":"The duodenum, jejunum and ileum are the major sites of chemical digestion and nutrient absorption.",
"large-intestine":"Absorbs water and electrolytes and forms feces. It includes the cecum, colon and rectum; the appendix is attached to the cecum.",
tongue:"A muscular organ that manipulates food, assists swallowing and speech, and bears much of the receptor surface for taste.",
"salivary-glands":"Produce saliva, which moistens the mouth and food. Salivary amylase starts digestion of starch.",
"kidney-left":"Filters blood and adjusts water, electrolyte and acid–base balance. The left kidney usually lies a little higher than the right. The shape shown is a procedural approximation.",
"kidney-right":"Forms urine and helps regulate blood pressure and fluid balance. The right kidney generally sits lower than the left because of the liver. The shape shown is a procedural approximation.",
ureters:"Paired muscular tubes that carry urine from the renal pelvis of each kidney to the urinary bladder by peristalsis.",
"urinary-bladder":"A distensible muscular organ in the pelvis that stores urine until voiding.",
"adrenal-gland-left":"Sits above the left kidney. The cortex produces steroid hormones; the medulla releases catecholamines.",
"adrenal-gland-right":"Sits above the right kidney. The cortex produces steroid hormones; the medulla releases catecholamines.",
"pituitary-gland":"Sits in the sella turcica of the sphenoid bone and connects to the hypothalamus. Its hormones regulate growth, reproduction and several other endocrine glands.",
"pineal-gland":"A small gland deep in the brain that secretes melatonin, contributing to the timing of sleep and circadian rhythms.",
thyroid:"The thyroid lies anterior to the upper trachea and produces hormones that affect metabolism. The adjacent parathyroid glands help maintain blood calcium.",
spleen:"An immune organ in the upper left abdomen. It filters blood, helps respond to blood-borne antigens, and removes old or damaged red blood cells.",
thymus:"An immune organ in the upper anterior mediastinum where T cells mature. It is generally more prominent in children and decreases in size after puberty.",
skull:"The skull protects the brain and forms the framework of the face. This atlas groups many cranial and facial bones in a single selectable structure.",
mandible:"The lower jaw bears the lower teeth and articulates with the temporal bones at the temporomandibular joints.",
sternum:"A flat bone at the front of the thorax. Costal cartilages connect the upper rib pairs to it directly or indirectly.",
sacrum:"Five fused vertebrae form the posterior part of the pelvis. The sacrum transmits load from the spine to the hip bones.",
"rectus-abdominis":"A paired anterior abdominal muscle. It flexes the trunk and helps compress abdominal contents.",
};
export const sections={skeletal:"7-introduction",muscular:"11-introduction",cardiovascular:"19-introduction",respiratory:"22-introduction",nervous:"13-introduction",digestive:"23-introduction",urinary:"25-introduction",integumentary:"5-introduction",other:"17-introduction"};

// Educational reference notes. The left and right records use the same anatomy
// where no relevant asymmetry is described; all exported keys are exact model IDs.
export const structureNotes = Object.create(null);
const openstax = slug => 'https://openstax.org/books/anatomy-and-physiology-2e/pages/' + slug;
const source = {
  upper: '11-5-muscles-of-the-pectoral-girdle-and-upper-limbs',
  lower: '11-6-appendicular-muscles-of-the-pelvic-girdle-and-lower-limbs',
  axial: '11-3-axial-muscles-of-the-head-neck-and-back',
  trunk: '11-4-axial-muscles-of-the-abdominal-wall-and-thorax',
  axialBone: '7-1-divisions-of-the-skeletal-system',
  upperBone: '8-2-bones-of-the-upper-limb',
  lowerBone: '8-4-bones-of-the-lower-limb',
  vessels: '20-5-circulatory-pathways',
  heart: '19-1-heart-anatomy',
  air: '22-1-organs-and-structures-of-the-respiratory-system',
  nerves: '13-4-the-peripheral-nervous-system',
  brain: '13-2-the-central-nervous-system',
  gut: '23-1-overview-of-the-digestive-system',
  accessory: '23-6-accessory-organs-in-digestion-the-liver-pancreas-and-gallbladder',
  kidney: '25-3-gross-anatomy-of-the-kidney',
  urine: '25-2-gross-anatomy-of-urine-transport',
  endocrine: '17-introduction',
  immune: '21-1-anatomy-of-the-lymphatic-and-immune-systems',
  eyes: '14-1-sensory-perception',
  skin: '5-1-layers-of-the-skin'
};
function add(idOrIds, functionText, section, extra = {}) {
  const ids = [idOrIds].flat();
  for (const [index, id] of ids.entries()) {
    const side = /-left$|-left-/.test(id) ? 'left' : /-right$|-right-/.test(id) ? 'right' : '';
    const note = { function: functionText, source: openstax(source[section]), ...extra };
    const related = (extra.related ?? []).map(s => s.replaceAll('{side}', side));
    if (ids.length === 2) related.push(ids[1 - index]);
    if (related.length) note.related = [...new Set(related)].filter(key => key !== id);
    structureNotes[id] = note;
  }
}
const sides = id => id.includes('{side}') ? ['left','right'].map(s => id.replaceAll('{side}', s)) : [id+'-left', id+'-right'];
const grouped = 'This selectable mesh groups multiple structures; attachments and pathways vary between its members.';
function muscle(id, region, latin, functionText, origin, insertion, innervation, bloodSupply, related) {
  const note = Object.fromEntries(Object.entries({latin, origin, insertion, innervation, bloodSupply, related}).filter(([,value])=>value));
  add(sides(id), functionText, region, note);
}
function muscleGroup(id, region, functionText, innervation, related, bilateral = true) {
  const note = { scope: grouped };
  if (innervation) note.innervation = innervation;
  if (related) note.related = related;
  add(bilateral ? sides(id) : id, functionText, region, note);
}

muscle('biceps-brachii','upper','Musculus biceps brachii','Supinates the forearm and flexes the elbow; also assists shoulder flexion.','Short head: coracoid process. Long head: supraglenoid tubercle and adjacent superior labrum.','Radial tuberosity and forearm fascia through the bicipital aponeurosis.','Musculocutaneous nerve.','Muscular branches of the brachial artery.',['radius-{side}','brachialis-{side}','nerves-of-{side}-upper-limb']);
muscle('triceps-brachii','upper','Musculus triceps brachii','Extends the elbow. Its long head also helps extend and adduct the arm.','Long head: infraglenoid tubercle. Lateral and medial heads: posterior humerus above and below the radial groove, respectively.','Olecranon of the ulna.','Radial nerve.','Mainly profunda brachii branches.',['ulna-{side}','humerus-{side}','biceps-brachii-{side}']);
muscle('brachialis','upper','Musculus brachialis','A primary elbow flexor; it flexes the joint in either pronation or supination.','Inferior half of the anterior humerus.','Ulnar tuberosity and coronoid process.','Mainly musculocutaneous; a lateral portion often receives radial innervation.','Brachial and radial recurrent branches.',['ulna-{side}','biceps-brachii-{side}']);
muscle('brachioradialis','upper','Musculus brachioradialis','Flexes the elbow most effectively when the forearm lies between pronation and supination.','Proximal lateral supracondylar ridge of the humerus.','Distal lateral radius just proximal to the styloid process.','Radial nerve.','Radial recurrent artery.',['radius-{side}','brachialis-{side}']);
muscle('coracobrachialis','upper','Musculus coracobrachialis','Flexes and adducts the arm at the shoulder.','Coracoid process of the scapula.','Middle of the medial humeral shaft.','Musculocutaneous nerve.','Brachial artery branches.',['scapula-{side}','biceps-brachii-{side}']);
muscle('deltoid','upper','Musculus deltoideus','The middle fibers abduct the arm. The anterior fibers assist flexion and medial rotation; the posterior fibers assist extension and lateral rotation.','Lateral clavicle, acromion and scapular spine.','Deltoid tuberosity of the humerus.','Axillary nerve.','Posterior circumflex humeral and thoracoacromial branches.',['supraspinatus-{side}','humerus-{side}','scapula-{side}']);
muscle('supraspinatus','upper','Musculus supraspinatus','Helps initiate shoulder abduction and stabilizes the humeral head.','Supraspinous fossa of the scapula.','Superior facet of the greater tubercle of the humerus.','Suprascapular nerve.','Suprascapular artery.',['scapula-{side}','infraspinatus-{side}','deltoid-{side}']);
muscle('infraspinatus','upper','Musculus infraspinatus','Laterally rotates the arm and stabilizes the glenohumeral joint.','Infraspinous fossa of the scapula.','Middle facet of the greater tubercle of the humerus.','Suprascapular nerve.','Suprascapular and circumflex scapular branches.',['supraspinatus-{side}','teres-minor-{side}','subscapularis-{side}']);
muscle('subscapularis','upper','Musculus subscapularis','Medially rotates the arm and holds the humeral head in the glenoid.','Subscapular fossa on the anterior scapula.','Lesser tubercle of the humerus.','Upper and lower subscapular nerves.','Subscapular artery and branches.',['scapula-{side}','infraspinatus-{side}','teres-minor-{side}']);
muscle('teres-minor','upper','Musculus teres minor','Laterally rotates the arm and works with the other rotator cuff muscles to stabilize the shoulder.','Lateral border of the scapula.','Inferior facet of the greater tubercle of the humerus.','Axillary nerve.','Circumflex scapular and posterior circumflex humeral branches.',['infraspinatus-{side}','teres-major-{side}']);
muscle('teres-major','upper','Musculus teres major','Adducts and medially rotates the arm; assists shoulder extension. Unlike teres minor, it is not part of the rotator cuff.','Posterior inferior angle and neighboring lateral border of the scapula.','Medial lip of the intertubercular sulcus of the humerus.','Lower subscapular nerve.','Circumflex scapular and thoracodorsal branches.',['teres-minor-{side}','latissimus-dorsi-{side}']);
muscle('pectoralis-major','upper','Musculus pectoralis major','Adducts and medially rotates the arm. The clavicular fibers assist flexion; the sternocostal fibers can extend an already flexed shoulder.','Medial clavicle, sternum, upper costal cartilages and external oblique aponeurosis.','Lateral lip of the humeral intertubercular sulcus.','Lateral and medial pectoral nerves.','Pectoral branches of the thoracoacromial artery and nearby branches.',['pectoralis-minor-{side}','sternum','humerus-{side}']);
muscle('pectoralis-minor','upper','Musculus pectoralis minor','Draws the scapula anteriorly and inferiorly; may assist inspiration when the scapula is fixed.','Typically ribs 3–5 near the costal cartilages.','Coracoid process of the scapula.','Mainly medial pectoral nerve.','Thoracoacromial and lateral thoracic branches.',['pectoralis-major-{side}','ribs-{side}','scapula-{side}']);
muscle('latissimus-dorsi','upper','Musculus latissimus dorsi','Extends, adducts and medially rotates the humerus.','Lower thoracic spinous processes, thoracolumbar fascia, iliac crest and lower ribs.','Floor of the intertubercular sulcus of the humerus.','Thoracodorsal nerve.','Thoracodorsal artery.',['teres-major-{side}','humerus-{side}']);
muscle('levator-scapulae','upper','Musculus levator scapulae','Elevates and contributes to downward rotation of the scapula.','Transverse processes of the upper cervical vertebrae (C1–C4).','Medial scapular border superior to the scapular spine.','Dorsal scapular nerve with upper cervical contributions.','Dorsal scapular and nearby cervical branches.',['scapula-{side}','cervical-vertebrae','rhomboid-muscles-{side}']);
muscle('serratus-anterior','upper','Musculus serratus anterior','Protracts and upwardly rotates the scapula and holds it against the thoracic wall.','External surfaces of the upper eight or nine ribs.','Anterior aspect of the medial border of the scapula.','Long thoracic nerve.','Lateral thoracic and thoracodorsal branches.',['ribs-{side}','scapula-{side}','trapezius-{side}']);
muscle('subclavius','upper','Musculus subclavius','Anchors and draws down the clavicle, helping stabilize the sternoclavicular region.','Junction of first rib and costal cartilage.','Inferior surface of the middle clavicle.','Nerve to subclavius.','Clavicular branch of the thoracoacromial artery.',['clavicle-{side}','ribs-{side}']);
muscle('trapezius','upper','Musculus trapezius','Elevates, retracts and depresses the scapula by region; upper and lower fibers contribute to upward rotation.','Occipital bone, nuchal ligament and C7–T12 spinous processes.','Lateral clavicle, acromion and scapular spine.','Spinal accessory nerve (CN XI) for motor supply; cervical nerves convey proprioceptive input.','Transverse cervical and regional branches.',['scapula-{side}','clavicle-{side}','serratus-anterior-{side}']);
muscle('biceps-femoris','lower','Musculus biceps femoris','Flexes the knee and laterally rotates the flexed leg. The long head also extends the hip.','Long head: ischial tuberosity. Short head: linea aspera and lateral supracondylar line.','Mainly the head of the fibula.','Tibial division of sciatic nerve to the long head, common fibular division to the short head.','Perforating branches of profunda femoris.',['fibula-{side}','semitendinosus-{side}','semimembranosus-{side}']);
muscle('gastrocnemius','lower','Musculus gastrocnemius','Plantarflexes the ankle and assists knee flexion because it crosses both joints.','Posterior distal femur above the medial and lateral condyles.','Posterior calcaneus through the calcaneal tendon.','Tibial nerve.','Sural branches of the popliteal artery.',['soleus-{side}','calcaneal-tendon-{side}']);
muscle('soleus','lower','Musculus soleus','Plantarflexes the ankle and supports standing posture; it does not cross the knee.','Posterior proximal fibula, soleal line of the tibia and intervening tendinous arch.','Posterior calcaneus through the calcaneal tendon.','Tibial nerve.','Posterior tibial and fibular branches.',['gastrocnemius-{side}','calcaneal-tendon-{side}']);
muscle('gluteus-maximus','lower','Musculus gluteus maximus','Powerfully extends and laterally rotates the thigh, especially during rising or climbing.','Posterior ilium, sacrum, coccyx and sacrotuberous ligament.','Iliotibial tract and gluteal tuberosity of the femur.','Inferior gluteal nerve.','Mainly inferior gluteal branches, with superior gluteal contribution.',['gluteus-medius-{side}','tensor-fasciae-latae-{side}','femur-{side}']);
muscle('gluteus-medius','lower','Musculus gluteus medius','Abducts the hip and stabilizes the pelvis when standing on one leg.','Outer ilium between the anterior and posterior gluteal lines.','Lateral surface of the greater trochanter.','Superior gluteal nerve.','Superior gluteal artery.',['gluteus-minimus-{side}','hip-bone-{side}','femur-{side}']);
muscle('gluteus-minimus','lower','Musculus gluteus minimus','Abducts and medially rotates the thigh and assists pelvic stability in gait.','Outer ilium between the anterior and inferior gluteal lines.','Anterior surface of greater trochanter.','Superior gluteal nerve.','Superior gluteal artery.',['gluteus-medius-{side}','femur-{side}']);
muscle('gracilis','lower','Musculus gracilis','Adducts the thigh; assists knee flexion and medial rotation of the flexed leg.','Body and inferior ramus of pubis.','Superior medial tibia via the pes anserinus.','Obturator nerve.','Branches of the obturator and profunda femoris systems.',['adductor-muscles-of-{side}-thigh','sartorius-{side}','semitendinosus-{side}']);
muscle('sartorius','lower','Musculus sartorius','Flexes, abducts and laterally rotates the hip; also flexes the knee.','Anterior superior iliac spine.','Superior medial tibia via the pes anserinus.','Femoral nerve.','Regional branches of the femoral artery.',['hip-bone-{side}','gracilis-{side}','tibia-{side}']);
muscle('semimembranosus','lower','Musculus semimembranosus','Extends the thigh, flexes the knee and helps medially rotate the flexed leg.','Ischial tuberosity.','Posterior medial condyle of the tibia with tendinous expansions.','Tibial division of the sciatic nerve.','Perforating branches of profunda femoris.',['semitendinosus-{side}','tibia-{side}']);
muscle('semitendinosus','lower','Musculus semitendinosus','Extends the thigh, flexes the knee and helps medially rotate the flexed leg.','Ischial tuberosity.','Superior medial tibia via the pes anserinus.','Tibial division of the sciatic nerve.','Perforating branches of profunda femoris.',['semimembranosus-{side}','gracilis-{side}','tibia-{side}']);
muscle('tensor-fasciae-latae','lower','Musculus tensor fasciae latae','Assists hip flexion, abduction and medial rotation and tightens the iliotibial tract. The tract itself is noncontractile.','Anterior superior iliac spine and adjacent anterior iliac crest.','Iliotibial tract, which attaches to the anterolateral proximal tibia.','Superior gluteal nerve (muscle).','Superior gluteal and lateral circumflex femoral branches (muscle).',['gluteus-medius-{side}','tibia-{side}']);
muscle('tibialis-anterior','lower','Musculus tibialis anterior','Dorsiflexes and inverts the foot and helps support the medial longitudinal arch.','Lateral condyle and proximal lateral tibia; adjacent interosseous membrane.','Medial cuneiform and base of the first metatarsal.','Deep fibular nerve.','Anterior tibial artery.',['tibia-{side}','bones-of-{side}-foot','extensor-muscles-of-{side}-leg']);
muscle('external-oblique','trunk','Musculus obliquus externus abdominis','Compresses the abdomen. Unilateral contraction bends the trunk to the same side and rotates it toward the opposite side.','External surfaces of ribs 5–12.','Linea alba, pubic tubercle and anterior iliac crest.','Lower thoracoabdominal and subcostal nerves.','Segmental thoracic and abdominal wall branches.',['internal-oblique-{side}','rectus-abdominis']);
muscle('internal-oblique','trunk','Musculus obliquus internus abdominis','Compresses the abdomen and helps rotate the trunk to the same side.','Thoracolumbar fascia, iliac crest and lateral inguinal ligament.','Lower ribs, linea alba and pubis through aponeurotic attachments.','Lower thoracoabdominal nerves and L1 branches.','Segmental and epigastric branches.',['external-oblique-{side}','transversus-abdominis-{side}']);
muscle('transversus-abdominis','trunk','Musculus transversus abdominis','Compresses abdominal contents and contributes to abdominal wall stability.','Inner surfaces of lower costal cartilages, thoracolumbar fascia, iliac crest and lateral inguinal ligament.','Linea alba and pubis through aponeurotic attachments.','Lower thoracoabdominal nerves and L1 branches.','Segmental and epigastric branches.',['internal-oblique-{side}','rectus-abdominis']);
muscle('quadratus-lumborum','trunk','Musculus quadratus lumborum','Laterally flexes the lumbar spine and fixes rib 12 during breathing.','Iliac crest and iliolumbar ligament.','Twelfth rib and upper lumbar transverse processes.','Subcostal nerve and anterior rami of lumbar spinal nerves.','Lumbar and iliolumbar branches.',['lumbar-vertebrae','iliopsoas-{side}']);
muscle('sternocleidomastoid','axial','Musculus sternocleidomastoideus','Tilts the head toward the same side and turns the face toward the opposite side. Bilateral action can flex the lower cervical spine.','Manubrium and medial clavicle.','Mastoid process and lateral superior nuchal line.','Spinal accessory nerve (CN XI) for motor supply, with cervical contributions for proprioception.','Regional branches including occipital and superior thyroid branches.',['clavicle-{side}','skull','cervical-vertebrae']);
muscle('platysma','axial','Platysma','Tenses superficial skin of the neck and helps depress the lower lip or mandible.','Superficial fascia over upper pectoral and deltoid regions.','Mandibular border and skin of the lower face.','Cervical branch of facial nerve (CN VII).','Regional submental and cervical branches.',['mandible','facial-muscles-{side}']);
muscle('masseter','axial','Musculus masseter','Elevates the mandible to close the jaw; parts of the muscle assist small forward or backward movements.','Zygomatic arch.','Lateral surface of the mandibular ramus and angle.','Masseteric branch of mandibular nerve (V3).','Masseteric branch of the maxillary artery and neighboring branches.',['mandible','temporalis-{side}','pterygoid-muscles-{side}']);
muscle('temporalis','axial','Musculus temporalis','Elevates the mandible. Posterior fibers assist in retracting it.','Temporal fossa and deep surface of temporal fascia.','Coronoid process and anterior border of mandibular ramus.','Deep temporal branches of mandibular nerve (V3).','Deep temporal arteries.',['mandible','masseter-{side}']);
add(sides('calcaneal-tendon'),'Transmits force from gastrocnemius and soleus to the heel during plantarflexion and push-off.','lower',{latin:'Tendo calcaneus',scope:'This is a tendon, not a contractile muscle.',related:['gastrocnemius-{side}','soleus-{side}','bones-of-{side}-foot']});
add('rectus-abdominis',details['rectus-abdominis'],'trunk',{latin:'Musculus rectus abdominis',origin:'Pubic crest and pubic symphysis.',insertion:'Xiphoid process and fifth through seventh costal cartilages.',innervation:'Lower thoracoabdominal nerves.',bloodSupply:'Superior and inferior epigastric arteries.',related:['sternum','external-oblique-left','external-oblique-right']});

for(const [id, region, description, nerve, related] of [
 ['adductor-muscles-of-{side}-thigh','lower','Medial thigh muscles bring the thigh toward the midline; different members assist either hip flexion or extension.','Mostly obturator nerve; the hamstring part of adductor magnus receives the tibial division of the sciatic nerve.',['gracilis-{side}','hip-bone-{side}']],
 ['deep-back-muscles','axial','The transversospinal group stabilizes and extends the spine; unilateral fibers contribute to contralateral rotation.','Posterior rami of spinal nerves.',['erector-spinae-{side}','thoracic-vertebrae']],
 ['deep-posterior-muscles-of-{side}-leg','lower','The deep compartment flexes the toes, helps plantarflex or invert the foot, and includes the popliteus near the knee.','Tibial nerve.',['soleus-{side}','bones-of-{side}-foot']],
 ['deep-rotators-of-{side}-hip','lower','Short deep muscles help laterally rotate the extended thigh and stabilize the femoral head.','Several branches of the sacral plexus, depending on the muscle.',['gluteus-maximus-{side}','hip-bone-{side}']],
 ['erector-spinae','axial','The iliocostalis, longissimus and spinalis columns extend and laterally flex the spine and resist forward trunk flexion.','Posterior rami of spinal nerves.',['deep-back-muscles-{side}','lumbar-vertebrae']],
 ['extensor-muscles-of-{side}-forearm','upper','The posterior forearm contains wrist and digit extensors; included muscles may also help supinate the forearm.','Radial nerve and its deep/posterior interosseous branches.',['radius-{side}','bones-of-{side}-hand']],
 ['extensor-muscles-of-{side}-leg','lower','Anterior compartment extensors lift the toes and dorsiflex the ankle.','Deep fibular nerve.',['tibialis-anterior-{side}','bones-of-{side}-foot']],
 ['extraocular-muscles','axial','Moves and aligns the eye. The rectus and oblique muscles act together to position gaze.','Oculomotor nerve (III) supplies most; trochlear (IV) supplies superior oblique and abducens (VI) supplies lateral rectus.',['eye-{side}','cranial-nerves-{side}']],
 ['facial-muscles','axial','Changes facial expression; several members close or shape the openings of the mouth and eye.','Facial nerve (CN VII).',['platysma-{side}','cranial-nerves-{side}']],
 ['fibularis-muscles','lower','The fibularis (peroneal) longus and brevis evert the foot and assist plantarflexion.','Superficial fibular nerve for the lateral-compartment longus and brevis.',['fibula-{side}','bones-of-{side}-foot']],
 ['flexor-muscles-of-{side}-forearm','upper','The anterior forearm group mainly flexes the wrist and digits, and includes pronator muscles.','Mostly median nerve; the flexor carpi ulnaris and ulnar part of flexor digitorum profundus receive ulnar supply.',['ulna-{side}','bones-of-{side}-hand']],
 ['iliopsoas','lower','The psoas major and iliacus join to produce powerful hip flexion and help stabilize the joint.','Iliacus: femoral nerve; psoas major: anterior rami of lumbar spinal nerves.',['lumbar-vertebrae','hip-bone-{side}','femur-{side}']],
 ['infrahyoid-muscles','axial','Moves or stabilizes the hyoid and larynx after elevation in swallowing.','Mostly ansa cervicalis; thyrohyoid receives C1 fibers that travel with the hypoglossal nerve.',['hyoid-bone','larynx']],
 ['intercostal-muscles','trunk','Segmental muscle layers stabilize the intercostal spaces and contribute to rib movements during breathing.','Intercostal nerves.',['ribs-{side}','diaphragm']],
 ['muscles-of-{side}-foot','lower','Intrinsic foot muscles control the toes and help support the arches.','Plantar muscles receive medial or lateral plantar branches; dorsal extensors receive deep fibular supply.',['bones-of-{side}-foot']],
 ['muscles-of-{side}-hand','upper','Intrinsic hand muscles enable fine finger movements, thumb opposition and grip control.','Median and ulnar nerves; the distribution varies by muscle.',['bones-of-{side}-hand']],
 ['prevertebral-muscles','axial','Deep anterior neck muscles flex and stabilize the head and cervical spine.','Anterior rami of cervical spinal nerves, with muscle-specific distribution.',['cervical-vertebrae']],
 ['pterygoid-muscles','axial','Medial and lateral pterygoids contribute to chewing and side-to-side jaw movements. Their roles in jaw opening and closing differ.','Branches of the mandibular nerve (V3).',['mandible','masseter-{side}']],
 ['quadriceps-femoris','lower','Four muscles extend the knee. Rectus femoris also crosses the hip and assists flexion.','Femoral nerve.',['patella-{side}','femur-{side}','tibia-{side}']],
 ['rhomboid-muscles','upper','Retract and downwardly rotate the scapula while holding its medial border toward the thorax.','Dorsal scapular nerve.',['scapula-{side}','levator-scapulae-{side}']],
 ['scalene-muscles','axial','Laterally flex the neck and can elevate the first two ribs during inspiration.','Anterior rami of cervical spinal nerves.',['cervical-vertebrae','ribs-{side}']],
 ['serratus-posterior-muscles','axial','Thin muscles link the vertebral column to the ribs; they may contribute to chest wall proprioception.','Intercostal nerves, with subcostal contribution inferiorly.',['ribs-{side}','thoracic-vertebrae']],
 ['splenius-muscles','axial','Extends the head and neck bilaterally and produces ipsilateral rotation and lateral flexion unilaterally.','Posterior rami of cervical spinal nerves.',['cervical-vertebrae','sternocleidomastoid-{side}']],
 ['suboccipital-muscles','axial','Small deep muscles produce fine movement and stabilization of the upper cervical joints and head.','Suboccipital nerve, the posterior ramus of C1.',['cervical-vertebrae','skull']],
 ['suprahyoid-muscles','axial','Raises the hyoid and floor of the mouth in swallowing and can assist jaw opening when the hyoid is fixed.','Branches associated with V3, VII and upper cervical fibers carried with XII, depending on the member.',['hyoid-bone','mandible']],
]) muscleGroup(id,region,description,nerve,related);
muscleGroup('muscles-of-larynx','axial','Intrinsic muscles reposition laryngeal cartilages to change the glottic opening and vocal-fold tension.','Recurrent laryngeal nerve to most intrinsic muscles; the external branch of the superior laryngeal nerve supplies cricothyroid.',['larynx','trachea'],false);
muscleGroup('muscles-of-pharynx','axial','Pharyngeal constrictors propel a swallowed bolus; longitudinal muscles elevate the pharynx and nearby structures. Soft palate muscles help seal the nasopharynx.','Mostly vagus via the pharyngeal plexus; stylopharyngeus is glossopharyngeal, and tensor veli palatini is supplied by V3.',['pharynx','esophagus','larynx'],false);
muscleGroup('muscles-of-tongue','axial','Extrinsic muscles reposition the tongue as a whole during speech and swallowing.','Mainly hypoglossal (XII); palatoglossus is supplied via the vagus (X).',['tongue','hyoid-bone','pharynx'],false);
muscleGroup('pelvic-floor-muscles','trunk','Supports pelvic organs and assists urinary and fecal continence while allowing intentional relaxation.','Sacral nerve branches supply the pelvic diaphragm; nearby sphincters have additional patterns.',['sacrum','urinary-bladder'],false);

const bones = [
 ['bones-of-{side}-foot','lowerBone','Tarsals, metatarsals and phalanges form the articulated framework that supports body weight and transfers force during walking.','Ossa pedis',['tibia-{side}','calcaneal-tendon-{side}'],true],
 ['bones-of-{side}-hand','upperBone','Carpals, metacarpals and phalanges provide the mobile framework for gripping and precise manipulation.','Ossa manus',['radius-{side}','ulna-{side}','muscles-of-{side}-hand'],true],
 ['clavicle','upperBone','Acts as a strut keeping the shoulder away from the thorax and transfers loads from the upper limb to the trunk.','Clavicula',['scapula-{side}','sternum']],
 ['costal-cartilages','axialBone','Connect ribs to the sternum directly or indirectly, or end freely in the floating ribs. Their flexibility permits chest wall movement.','Cartilagines costales',['ribs-{side}','sternum'],true],
 ['femur','lowerBone','The thigh bone transfers load from the hip to the knee. Its neck connects the head to the shaft; the distal condyles form part of the knee joint.','Femur',['hip-bone-{side}','patella-{side}','tibia-{side}']],
 ['fibula','lowerBone','The slender lateral leg bone provides muscle attachments and forms the lateral malleolus at the ankle. It bears much less weight than the tibia.','Fibula',['tibia-{side}','bones-of-{side}-foot']],
 ['hip-bone','lowerBone','The ilium, ischium and pubis meet at the acetabulum, which receives the femoral head and transmits load between trunk and thigh.','Os coxae',['sacrum','femur-{side}']],
 ['humerus','upperBone','The arm bone meets the scapula proximally and the radius and ulna distally, linking shoulder motion with elbow mechanics.','Humerus',['scapula-{side}','radius-{side}','ulna-{side}']],
 ['patella','lowerBone','A sesamoid bone in the quadriceps tendon that increases leverage for knee extension and rides in the femoral trochlear groove.','Patella',['quadriceps-femoris-{side}','femur-{side}','tibia-{side}']],
 ['radius','upperBone','The thumb-side forearm bone rotates around the ulna in pronation and supination and bears much of the load across the wrist.','Radius',['ulna-{side}','humerus-{side}','bones-of-{side}-hand']],
 ['ribs','axialBone','Curved bones form the lateral thoracic cage, protect thoracic organs and move at vertebral articulations during breathing.','Costae',['thoracic-vertebrae','costal-cartilages-{side}','sternum'],true],
 ['scapula','upperBone','The shoulder blade provides the glenoid cavity for the humeral head and a moving platform for arm elevation.','Scapula',['humerus-{side}','clavicle-{side}','serratus-anterior-{side}']],
 ['tibia','lowerBone','The larger medial leg bone carries weight from the knee to the ankle. Its distal medial projection forms the medial malleolus.','Tibia',['fibula-{side}','femur-{side}','bones-of-{side}-foot']],
 ['ulna','upperBone','The little-finger-side forearm bone forms the principal hinge with the humerus at the elbow. Its olecranon forms the bony tip of the elbow.','Ulna',['radius-{side}','humerus-{side}','triceps-brachii-{side}']],
];
for (const [id,section,description,latin,related,group] of bones) add(sides(id),description,section,{latin,related,...(group?{scope:grouped}:{})});
for (const [id,description,latin,related,group] of [
 ['cervical-vertebrae','Seven cervical vertebrae support the head and protect neural structures; C1 and C2 specialize in head movement.','Vertebrae cervicales',['skull','thoracic-vertebrae','spinal-cord'],true],
 ['thoracic-vertebrae','The twelve thoracic vertebrae articulate with ribs and comprise the spinal region behind the chest.','Vertebrae thoracicae',['cervical-vertebrae','lumbar-vertebrae','ribs-left'],true],
 ['lumbar-vertebrae','Five large lumbar vertebrae support substantial axial loads and permit flexion and extension before the spine joins the sacrum.','Vertebrae lumbales',['thoracic-vertebrae','sacrum','intervertebral-discs'],true],
 ['coccyx','The small terminal segment of the vertebral column provides attachments for pelvic floor structures.','Coccyx',['sacrum','pelvic-floor-muscles']],
 ['hyoid-bone','A suspended neck bone supporting the tongue and anchoring muscles involved in swallowing and speech.','Os hyoideum',['muscles-of-tongue','larynx','suprahyoid-muscles-left']],
 ['intervertebral-discs','Fibrocartilaginous joints distribute loads and allow controlled motion between adjacent vertebral bodies. They are absent between C1 and C2.','Disci intervertebrales',['lumbar-vertebrae','thoracic-vertebrae'],true],
 ['lower-teeth','Mandibular teeth cut, tear and grind food according to their shape and support articulation during speech.',null,['mandible','upper-teeth'],true],
 ['upper-teeth','Maxillary teeth meet the lower teeth during chewing, while incisors, canines, premolars and molars handle different tasks.',null,['lower-teeth','skull'],true],
 ['nasal-cartilages','The cartilaginous framework supports the anterior nose and helps keep the entrance to the nasal airway open.','Cartilagines nasi',['skull','pharynx'],true],
 ['mandible',details.mandible,'Mandibula',['skull','masseter-left','lower-teeth']],
 ['sacrum',details.sacrum,'Os sacrum',['lumbar-vertebrae','hip-bone-left','coccyx']],
 ['skull',details.skull,'Cranium',['mandible','brain','cervical-vertebrae'],true],
 ['sternum',details.sternum,'Sternum',['ribs-left','clavicle-left','heart']],
]) add(id,description,'axialBone',{...(latin?{latin}:{}),related,...(group?{scope:grouped}:{})});

add('skin',details.skin,'skin',{latin:'Cutis',bloodSupply:'Vascular networks in the dermis supply the skin; the epidermis itself is avascular.',innervation:'Cutaneous branches of regional peripheral nerves and associated sensory receptors.',scope:'The model shows the external body surface, rather than histological layers.',related:['facial-muscles-left','muscles-of-left-hand']});

add('heart',details.heart,'heart',{latin:'Cor',bloodSupply:'Right and left coronary arteries arise from the ascending aorta; most venous return goes through the coronary sinus.',innervation:'The cardiac plexus conveys sympathetic and vagal input that modulates the intrinsic pacemaking system.',related:['aorta','coronary-arteries','cardiac-veins','pulmonary-arteries','pulmonary-veins']});
add('aorta',details.aorta,'vessels',{latin:'Aorta',related:['heart','coronary-arteries','arteries-of-thorax','arteries-of-abdomen']});
for(const [id,related,latin] of [
 ['coronary-arteries',['heart','aorta'],'Arteriae coronariae'],
 ['cardiac-veins',['heart','coronary-arteries'],null],
 ['pulmonary-arteries',['heart','lung-left','lung-right'],'Arteriae pulmonales'],
 ['pulmonary-veins',['heart','lung-left','lung-right'],'Venae pulmonales'],
 ['hepatic-portal-vein',['liver','small-intestine','spleen'],'Vena portae hepatis'],
 ['inferior-vena-cava',['heart','veins-of-pelvis','veins-of-abdomen'],'Vena cava inferior'],
 ['superior-vena-cava',['heart','veins-of-thorax','veins-of-left-head-and-neck'],'Vena cava superior']
]) add(id,details[id],'vessels',{related,...(latin?{latin}:{})});
for (const [id,description,related] of [
 ['arteries-of-abdomen','Abdominal branches of the aorta distribute blood to digestive organs, kidneys and the body wall. Major visceral branches include celiac, mesenteric and renal arteries.',['aorta','liver','small-intestine']],
 ['arteries-of-brain','Internal carotid and vertebrobasilar systems supply the brain. Their communications near the brain base form the cerebral arterial circle.',['brain','brainstem','aorta']],
 ['arteries-of-pelvis','Iliac branches supply the pelvis and continue toward the lower limbs. Internal iliac branches supply much of the pelvic wall and organs.',['arteries-of-abdomen','urinary-bladder','arteries-of-left-lower-limb']],
 ['arteries-of-thorax','Systemic thoracic branches supply the chest wall and internal thoracic structures; pulmonary arteries are a separate circulation.',['aorta','ribs-left','pulmonary-arteries']],
 ['veins-of-abdomen','Abdominal veins return blood through the inferior vena cava or pass through the hepatic portal system before entering the systemic circulation.',['inferior-vena-cava','hepatic-portal-vein','liver']],
 ['veins-of-brain','Cerebral veins drain into dural venous sinuses, which ultimately convey blood toward the internal jugular veins.',['brain','veins-of-left-head-and-neck']],
 ['veins-of-pelvis','The iliac veins collect blood from the pelvic walls and organs and the lower limbs before joining the inferior vena cava.',['veins-of-left-lower-limb','inferior-vena-cava']],
 ['veins-of-thorax','The brachiocephalic veins join to form the superior vena cava; the azygos system drains much of the thoracic wall into it.',['superior-vena-cava','ribs-left']]
]) add(id,description,'vessels',{scope:grouped,related});
for(const [id,description,related] of [
 ['arteries-of-{side}-head-and-neck','Carotid branches supply head and neck tissues; vertebral arteries travel through the cervical region to the posterior cranial circulation.',['arteries-of-brain','cervical-vertebrae']],
 ['arteries-of-{side}-lower-limb','The femoral and popliteal pathways carry blood toward the leg and foot through their branching arterial network.',['arteries-of-pelvis','femur-{side}']],
 ['arteries-of-{side}-upper-limb','The subclavian, axillary and brachial pathway distributes blood to the arm, continuing as radial and ulnar pathways toward the hand.',['aorta','humerus-{side}']],
 ['veins-of-{side}-head-and-neck','Jugular and associated veins return blood from the head and neck toward the brachiocephalic venous system.',['veins-of-brain','superior-vena-cava']],
 ['veins-of-{side}-lower-limb','Deep and superficial veins return blood toward the iliac veins; valves and muscle contraction assist flow against gravity.',['veins-of-pelvis','femur-{side}']],
 ['veins-of-{side}-upper-limb','Deep veins and superficial pathways such as the cephalic and basilic veins return blood from the arm toward the axillary and subclavian veins.',['superior-vena-cava','humerus-{side}']]
]) add(sides(id),description,'vessels',{scope:grouped,related});

add('lung-left',details['lung-left'],'air',{latin:'Pulmo sinister',bloodSupply:'Pulmonary arteries supply gas-exchange capillaries; bronchial arteries nourish supporting tissues.',innervation:'Pulmonary plexus with vagal and sympathetic fibers.',related:['lung-right','bronchi','heart','pulmonary-arteries','pulmonary-veins']});
add('lung-right',details['lung-right'],'air',{latin:'Pulmo dexter',bloodSupply:'Pulmonary arteries supply gas-exchange capillaries; bronchial arteries nourish supporting tissues.',innervation:'Pulmonary plexus with vagal and sympathetic fibers.',related:['lung-left','bronchi','diaphragm','pulmonary-arteries','pulmonary-veins']});
add('diaphragm',details.diaphragm,'trunk',{latin:'Diaphragma',origin:'Xiphoid, lower rib margins and lumbar attachments via the crura and arcuate ligaments.',insertion:'Central tendon.',innervation:'Phrenic nerves supply motor function (C3–C5).',bloodSupply:'Inferior and superior phrenic, musculophrenic and pericardiacophrenic branches.',related:['lung-left','lung-right','liver','intercostal-muscles-left']});
add('larynx',details.larynx,'air',{latin:'Larynx',bloodSupply:'Superior and inferior laryngeal arteries.',innervation:'Superior and recurrent laryngeal branches of the vagus; their sensory and motor territories differ.',scope:grouped,related:['muscles-of-larynx','pharynx','trachea']});
add('trachea',details.trachea,'air',{latin:'Trachea',bloodSupply:'Inferior thyroid branches in the neck and bronchial branches in the thorax.',innervation:'Vagal and sympathetic fibers.',related:['larynx','bronchi','esophagus']});
add('bronchi',details.bronchi,'air',{latin:'Bronchi',bloodSupply:'Bronchial arteries supply airway walls.',innervation:'Autonomic fibers via the pulmonary plexuses.',scope:grouped,related:['trachea','lung-left','lung-right']});

add('brain',details.brain,'brain',{latin:'Cerebrum',bloodSupply:'Mainly anterior, middle and posterior cerebral arteries, with territories that differ by region.',related:['brainstem','cerebellum','cerebrum-deep-structures','arteries-of-brain']});
add('brainstem',details.brainstem,'brain',{latin:'Truncus encephali',bloodSupply:'Regional branches of the vertebral and basilar system.',scope:grouped,related:['brain','spinal-cord','cerebellum']});
add('cerebellum',details.cerebellum,'brain',{latin:'Cerebellum',bloodSupply:'Superior, anterior inferior and posterior inferior cerebellar arteries.',related:['brainstem','brain','arteries-of-brain']});
add('cerebrum-deep-structures',details['cerebrum-deep-structures'],'brain',{scope:grouped,related:['brain','brainstem']});
add('spinal-cord',details['spinal-cord'],'brain',{latin:'Medulla spinalis',bloodSupply:'Anterior and posterior spinal arteries supplemented by segmental medullary branches.',related:['brainstem','spinal-nerve-roots-left','spinal-nerve-roots-right','lumbar-vertebrae']});
for (const [id,description,related] of [
 ['cranial-nerves','Cranial nerves convey sensory, motor or autonomic signals according to nerve. Several serve the head and neck; the vagus also reaches thoracic and abdominal organs.',['brainstem','eye-{side}','larynx']],
 ['intercostal-nerves','Anterior rami of T1–T11 run along the thoracic wall, supply intercostal muscles and convey sensory input from the wall.',['intercostal-muscles-{side}','ribs-{side}']],
 ['nerves-of-{side}-lower-limb','The lumbar and sacral plexuses distribute spinal nerve fibers to the lower limb; their branches supply muscles, skin and joints.',['spinal-cord','gluteus-maximus-{side}','femur-{side}']],
 ['nerves-of-{side}-upper-limb','The brachial plexus, typically formed by the C5–T1 anterior rami, redistributes fibers into the major nerves of the upper limb.',['cervical-vertebrae','biceps-brachii-{side}','muscles-of-{side}-hand']],
 ['spinal-nerve-roots','Dorsal roots convey sensory input and include a ganglion; ventral roots carry motor output. The roots unite to form mixed spinal nerves.',['spinal-cord','intervertebral-discs']],
 ['sympathetic-trunk','A paravertebral chain of autonomic ganglia helps distribute sympathetic signals to the head, trunk and limbs.',['spinal-cord','spinal-nerve-roots-{side}']]
]) add(sides(id),description,'nerves',{scope:grouped,related});
for(const [id,latin,bloodSupply,innervation,related,section] of [
 ['esophagus','Oesophagus','Segmental supply including inferior thyroid, thoracic aortic and left gastric branches.','Vagal and sympathetic fibers form an esophageal plexus.',['pharynx','stomach','trachea'],'gut'],
 ['gallbladder','Vesica biliaris','Cystic artery, usually arising from the right hepatic artery.','Autonomic fibers via the hepatic plexus.',['liver','pancreas','small-intestine'],'accessory'],
 ['large-intestine','Intestinum crassum','Superior and inferior mesenteric branches serve different regions; additional pelvic supply reaches the distal rectum.','Vagal and pelvic splanchnic parasympathetic territories, with sympathetic and enteric supply.',['small-intestine','arteries-of-abdomen','hepatic-portal-vein'],'gut'],
 ['liver','Hepar','Receives oxygenated blood via the hepatic artery and nutrient-rich blood via the hepatic portal vein. Hepatic veins drain to the inferior vena cava.','Autonomic fibers via the hepatic plexus.',['hepatic-portal-vein','gallbladder','inferior-vena-cava'],'accessory'],
 ['pancreas','Pancreas','Pancreaticoduodenal arteries supply the head; splenic branches supply much of the body and tail.','Parasympathetic and sympathetic fibers reach it through upper abdominal plexuses.',['stomach','small-intestine','gallbladder'],'accessory'],
 ['pharynx','Pharynx','Regional supply includes the ascending pharyngeal and branches of the facial and maxillary arteries.','Sensory and motor supply varies by region; the vagus provides most pharyngeal motor supply.',['larynx','esophagus','muscles-of-pharynx'],'gut'],
 ['salivary-glands',null,'Blood supply differs between the parotid, submandibular and sublingual glands.','Parasympathetic secretomotor fibers travel via glossopharyngeal pathways to parotid and facial nerve pathways to submandibular and sublingual glands.',['tongue','pharynx'],'gut'],
 ['small-intestine','Intestinum tenue','Mainly superior mesenteric branches, with celiac contributions to the proximal duodenum.','Vagal parasympathetic and sympathetic fibers interact with the enteric nervous system.',['stomach','pancreas','large-intestine'],'gut'],
 ['stomach','Gaster','Branches of the celiac system, including gastric, gastro-omental and short gastric arteries.','Vagal and sympathetic fibers modulate enteric activity.',['esophagus','small-intestine','pancreas'],'gut'],
 ['tongue','Lingua','Lingual artery and branches.','Motor supply is mostly hypoglossal (XII); general sensation and taste depend on the region and use separate pathways.',['muscles-of-tongue','salivary-glands','pharynx'],'gut']
]) add(id,details[id],section,{...(latin?{latin}:{}),bloodSupply,innervation,related,...(['salivary-glands','gallbladder'].includes(id)?{scope:grouped}:{})});

for(const side of ['left','right']){
  const other = side==='left'?'right':'left';
  add('kidney-'+side,details['kidney-'+side],'kidney',{latin:side==='left'?'Ren sinister':'Ren dexter',bloodSupply:'A renal artery from the abdominal aorta supplies each kidney; renal veins drain to the inferior vena cava.',innervation:'Autonomic fibers reach the kidney through the renal plexus.',scope:'The two kidney meshes are procedural external-shape approximations, not interior renal models.',related:['kidney-'+other,'ureters','adrenal-gland-'+side,'inferior-vena-cava']});
}
add('ureters',details.ureters,'urine',{latin:'Ureteres',bloodSupply:'Segmental branches along their abdominal and pelvic course; the supplying arteries differ by level.',scope:grouped,related:['kidney-left','kidney-right','urinary-bladder']});
add('urinary-bladder',details['urinary-bladder'],'urine',{latin:'Vesica urinaria',bloodSupply:'Vesical and adjacent pelvic arteries.',innervation:'Autonomic input controls the detrusor and bladder outlet; the nearby external urethral sphincter has somatic pudendal control.',related:['ureters','pelvic-floor-muscles','arteries-of-pelvis']});
for(const side of ['left','right']){
 add('adrenal-gland-'+side,details['adrenal-gland-'+side],'endocrine',{latin:'Glandula suprarenalis',bloodSupply:'Superior, middle and inferior suprarenal arteries.',innervation:'Preganglionic sympathetic fibers synapse on chromaffin cells in the medulla.',related:['kidney-'+side,'adrenal-gland-'+(side==='left'?'right':'left')]});
}
add(sides('eye'),'Focuses light on the retina, where photoreceptors begin transforming light into neural signals.','eyes',{latin:'Bulbus oculi',bloodSupply:'Ophthalmic artery branches, including the central retinal and ciliary arteries.',innervation:'The optic nerve carries retinal signals; ocular sensation and autonomic functions involve other pathways.',related:['extraocular-muscles-{side}','cranial-nerves-{side}','brain']});
add('pineal-gland',details['pineal-gland'],'endocrine',{latin:'Glandula pinealis',related:['brain','cerebrum-deep-structures']});
add('pituitary-gland',details['pituitary-gland'],'endocrine',{latin:'Hypophysis',bloodSupply:'Hypophyseal arteries; the hypophyseal portal system carries hypothalamic signals to the anterior lobe.',related:['brain','thyroid','adrenal-gland-left','adrenal-gland-right']});
add('spleen',details.spleen,'immune',{latin:'Splen',bloodSupply:'Splenic artery from the celiac trunk; the splenic vein usually joins the superior mesenteric vein to form the hepatic portal vein.',related:['hepatic-portal-vein','stomach','pancreas']});
add('thymus',details.thymus,'immune',{latin:'Thymus',related:['sternum','heart','thyroid']});
add('thyroid',details.thyroid,'endocrine',{latin:'Glandula thyroidea',bloodSupply:'Superior and inferior thyroid arteries commonly supply the thyroid; nearby parathyroid supply is variable.',scope:grouped,related:['pituitary-gland','trachea','larynx']});
