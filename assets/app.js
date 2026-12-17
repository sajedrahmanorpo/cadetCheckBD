"use strict";
/* ================= i18n ================= */
var LANG = "bn";
var I18N = {
en:{
  skipLink:"Skip to the checker", brandSub:"ISSB Eligibility Checker", navChecker:"Checker", navCompare:"Compare", navSources:"Sources",
  stripUnofficial:"Unofficial checker — not a government website", stripChecked:"Criteria checked:",
  stripOpen:"Navy and Air Force applications are open",
  heroKicker:"Officer cadet entry · Army, Navy, Air Force",
  heroTitle:"Army, Navy, Air Force — where can you apply? Find out in one go",
  heroLede:"Fill in one short form — your age, GPA and height. You get a separate result for each force: where you can apply, where you fall short, and by exactly how much.",
  heroStart:"Check my eligibility", heroSample:"See a sample result",
  heroNote:"Takes about 2 minutes · No login needed · Your details never leave this browser",
  metaForces:"Enter your details", metaCriteria:"See a separate result for each force", metaLangs:"Apply on the official site",
  inputSummary:"Your details — born {dob} · SSC {ssc} · HSC {hsc} · height {height} · weight {weight} kg · chest {chest}", hscPendingShort:"result pending",
  noticeTitle:"Which courses are open now?", noticeChecked:"Checked: 16 Dec 2026", officialSite:"Go to the official site",
  checkerTitle:"Your details",
  checkerSub:"Just three short steps. Get your date of birth and height right — those two cause the most mistakes.",
  resultTitle:"Your result",
  step1Label:"Step 1 of 3 · Personal", step2Label:"Step 2 of 3 · Education", step3Label:"Step 3 of 3 · Physical",
  s1Title:"Personal details", s1Sub:"Your age is counted on each course's cutoff date, not from today — that is why we need your date of birth.",
  dobLabel:"Date of birth", dobHint:"Copy it from your SSC certificate. A different date on an affidavit will not be accepted.",
  genderLabel:"Gender", male:"Male", female:"Female",
  maritalLabel:"Marital status", selectOne:"Select one", unmarried:"Unmarried", married:"Married", divorced:"Divorced / widowed",
  citizenLabel:"Bangladeshi citizen?", yes:"Yes", no:"No", unsure:"Not sure",
  servingLabel:"Currently serving in the armed forces?",
  servingHint:"For serving personnel, the Army and Navy age range is 18–23.",
  s2Title:"Education", s2Sub:"Your SSC and HSC results, exactly as printed on the mark sheets.",
  curriculumLabel:"Curriculum", national:"National curriculum (SSC/HSC)", englishMed:"English medium (O/A Level)",
  sscLabel:"SSC GPA", hscLabel:"HSC GPA", hscStatusLabel:"HSC result",
  hscPassed:"Published", hscAppearing:"Appearing / result pending",
  groupLabel:"Group (HSC)", science:"Science", humanities:"Humanities", business:"Business Studies",
  physMathLabel:"Did you have Physics and Maths in both SSC and HSC?",
  gradeALabel:"Grade A in Physics and Maths (in both SSC and HSC)?",
  gradeAHint:"Required for Air Force GD(P), GD(N) and technical branches.",
  englishTitle:"Grade-based rules for English medium",
  englishBody:"O/A Level candidates are not judged by GPA — each force sets its own grade requirements. Your result will list each force's grade rules with a “Needs verification” verdict so you can match your own grades.",
  s3Title:"Physical details", s3Sub:"Measure properly if you can. The medical board will measure again, and their reading is the one that counts.",
  heightLabel:"Height", feet:"Feet", inch:"Inch", weightLabel:"Weight (kg)",
  chestNormalLabel:"Chest — normal (inch)", chestExpandedLabel:"Chest — expanded (inch)", chestNormalHint:"Breathe out normally and measure without puffing your chest.", chestExpandedHint:"Take a deep breath, expand your chest as much as you can, then measure. It must be at least 2 inches more than the normal measurement.",
  glassesLabel:"Do you wear glasses?", eyesightLabel:"Eyesight with glasses",
  eyeCorrected:"6/6 with glasses", eyeWorse:"Below 6/6 even with glasses", eyeUnknown:"Don't know",
  issbPrevLabel:"Previously screened out / rejected at ISSB?",
  issbNever:"Never", issbOnce:"Once", issbTwice:"Twice or more",
  dismissedLabel:"Ever dismissed, or declared unfit by an appeal medical board?",
  back:"← Back", next:"Next step →", reset:"Clear all", checkBtn:"See my result", stickyCheck:"Check eligibility",
  staleNote:"You changed your details — run the check again for an updated result.",
  copyResult:"Copy result", downloadResult:"Save result (.txt)", editInputs:"Change details and check again",
  compareTitle:"The three forces side by side",
  compareSub:"Age, GPA, height — the differences in one place. For the full conditions the official circular is final; this is only for comparing.",
  cmpCriterion:"Criterion",
  trustTitle:"Where this comes from, and how far to trust it", trustSub:"All criteria were last checked against the circulars on 16 Dec 2026.",
  officialPortals:"Official portals", disclaimerTitle:"Disclaimer",
  disclaimerBody:"This is not a government website and it cannot select anyone. It only matches your details against the published conditions. The written test, ISSB and the medical board decide the rest — so read the official circular yourself before you apply and pay any fee.",
  privacyTitle:"Privacy",
  privacyBody:"There is no account to open. Everything is worked out in this browser; your details are not sent anywhere or saved. Only your language choice is remembered on this device.",
  footerLine:"CadetCheck BD — an ISSB eligibility checker for officer cadet candidates in Bangladesh.", footerChecked:"Criteria last checked: 16 Dec 2026",
  /* dynamic */
  openBadge:"Open", nextBadge:"Next course", closedBadge:"Closed",
  deadlineOn:"Deadline {date}", daysLeft:"{n} days left", lastDay:"Last day today",
  closedOn:"Applications closed {date} · checked against the next course's standard criteria",
  armyCourse:"BMA Long Course", navyCourse:"Officer Cadet 2027-B (2nd Group)", afCourse:"96 BAFA Course",
  armyMeta:"Officer Cadet — regular commission",
  navyMeta:"Executive, Engineering, Electrical & Supply branches",
  afMeta:"GD(P), GD(N), Logistics/ATC/ADWC/Meteorology, Admin",
  errStep:"Please complete the highlighted field to continue.",
  errAll:"One field still needs attention — we took you to it.",
  errDob:"Please enter your date of birth, exactly as on your SSC certificate.",
  errGender:"Please select your gender — height and chest limits differ for men and women.",
  errMarital:"Please select your marital status.",
  errCitizen:"Please tell us whether you are a Bangladeshi citizen.",
  errServing:"Please tell us whether you are currently serving in the armed forces.",
  errSsc:"Please enter your SSC GPA, between 0 and 5 — for example 4.83.",
  errHsc:"Please enter your HSC GPA, between 0 and 5 — or mark the result as pending above.",
  errGroup:"Please select your HSC group (Science, Humanities or Business).",
  errPhysMath:"Please tell us whether you had Physics and Maths in both SSC and HSC.",
  errGradeA:"Please tell us about your Physics and Maths grades — choose “Not sure” if you do not remember.",
  errHeight:"Please enter your height — feet and inches, or switch to cm.",
  errWeight:"Please enter your weight in kg.",
  errChestNormal:"Please enter your normal chest measurement in inches.",
  errChestExpanded:"Please enter your expanded chest measurement in inches.",
  errChestOrder:"Expanded chest cannot be smaller than normal chest — please check the two numbers.",
  errGlasses:"Please tell us whether you wear glasses.",
  errEyesight:"Please select your eyesight with glasses — choose “Don’t know” if you are not sure.",
  errIssbPrev:"Please tell us whether you have been screened out or rejected at ISSB before.",
  errDismissed:"Please answer the dismissal question — choose “No” if it has never happened.",
  stPass:"OK", stFail:"Shortfall", stWarn:"To verify", stInfo:"Info",
  maritalHint:"Candidates must be unmarried in all three forces.",
  gpaHint:"Copy it from the mark sheet, between 0 and 5.",
  hscStatusHint:"If the result is still pending, choose that — everything else will still be checked.",
  groupHint:"The group you studied in HSC.",
  heightHint:"Barefoot, standing straight against a wall.",
  weightHint:"A home scale reading is fine.",
  eyesightHint:"Not sure? Choose “Don’t know” — your result will say what to verify.",
  issbPrevHint:"Never been to ISSB? Choose “Never”.",
  copied:"Result copied", copyFailed:"Copy failed — use Save instead",
  summaryEligible:"You can apply to {n} of the 3 forces",
  summaryNone:"You cannot apply to any force right now",
  summarySub:"{e} eligible · {v} to verify · {x} not eligible. Read the card for each force before you decide — and remember the circular and the medical board have the final word.",
  verdictEligible:"Eligible — you can apply", verdictNot:"Cannot apply yet", verdictVerify:"One thing to verify",
  applyBtn:"Apply on the official site", applyNext:"Official site (next course)",
  critAge:"Age", critCitizen:"Citizenship & marital status", critEducation:"Education",
  critHeight:"Height", critWeight:"Weight", critChest:"Chest", critEyes:"Eyesight", critHistory:"ISSB / service history",
  ageOn:"Age on {date} (cutoff): {age}. Required: {range}.",
  ageOver:"Over the limit by {gap}.", ageUnder:"Below the minimum by {gap} — you reach it on {date}.",
  ageRelaxedArmy:"Above the standard limit, but the 98th course relaxed age up to 23 — check whether the next circular does the same.",
  citizenOk:"Bangladeshi citizen, unmarried.",
  citizenFail:"Must be an unmarried Bangladeshi citizen.",
  marriedFail:"Candidates must be unmarried.",
  gpaLine:"SSC {ssc} · HSC {hsc}. Required: {req}.",
  gpaPending:"SSC {ssc} · HSC result pending. Required: {req}. Final verdict after your HSC result.",
  gpaEachShort:"{exam} GPA is {gap} short.", gpaCombinedShort:"Combined GPA is {gap} short ({have} of {need}).",
  armyGpaReq:"GPA 4.50 in each (standard)",
  armyRelaxed:"Below the standard 4.50, but meets the relaxed window used in the 98th course (4.00 each + combined 8.50). Verify in the next circular.",
  navyGpaReq:"Science with Maths + Physics in both, GPA 4.00 each, combined 8.50",
  navyGroupFail:"Navy requires Science group in SSC and HSC.",
  navySubjectFail:"Maths and Physics are required in both SSC and HSC.",
  afEduReq:"GPA 4.50 in each",
  afBranchFit:"Branch fit: {branches}",
  afBranchPossible:"Possible after verification: {branches}",
  afNoBranch:"No branch matches yet — see the failed items below.",
  afScienceNeeded:"GD(P), GD(N) and technical branches need Science with grade A in Physics & Maths; Admin accepts any group with GPA 4.50 in each.",
  afGradeAFail:"Grade A in Physics & Maths is required for GD(P), GD(N) and technical branches.",
  afGradeAUnsure:"Confirm your Physics & Maths grades — grade A in both is required for GD(P), GD(N) and technical branches.",
  englishEdu:"English medium — check your grades against this rule: {rule}",
  armyEnglishRule:"O Level: 2 A, 3 B, 1 C in 6 subjects; A Level: B in 2 subjects.",
  navyEnglishRule:"O Level: 2 A + 4 B in 6 subjects; A Level: B in 3 subjects including Physics & Maths.",
  afEnglishRule:"GD/technical: O Level B in 5 subjects incl. Physics & Maths, A Level B in Physics & Maths. Admin: O Level B in 5 subjects, A Level B in 2 subjects.",
  heightLine:"Your height: {have}. Minimum: {need}.",
  heightShort:"{gap} short.",
  afHeightNote:"GD branches need {gd} for women; other branches {other}.",
  weightLine:"Your weight: {have} kg. Minimum: {need} kg.",
  weightShort:"{gap} kg short.",
  afWeight:"Your weight: {have} kg. The Air Force does not publish a fixed minimum — weight is checked against an age-and-height chart at the medical, so this does not block your verdict here.",
  chestLine:"Your chest: {normal}\" normal / {expanded}\" expanded. Required: {needNormal}\" / {needExpanded}\".",
  chestNormalShort:"Normal chest is {gap}\" short.",
  chestExpandedShort:"Expanded chest is {gap}\" short.",
  chestExpansionShort:"Expansion is {gap}\" — at least 2\" is required.",
  eyesOk:"No glasses — 6/6 standard met on this check.",
  eyesGlassesArmy:"You wear glasses — final eyesight standard is confirmed at the medical board.",
  eyesGlassesNavy:"Executive branch requires 6/6 eyesight; other branches have relaxed standards — verify for your branch.",
  eyesGlassesAF:"GD(P) and GD(N) require 6/6 without glasses; other branches allow relaxed standards — verify.",
  eyesWorse:"Below 6/6 even with glasses — this may fail the medical eyesight standard. Verify with an eye specialist and the circular.",
  historyOk:"No previous ISSB rejection or dismissal declared.",
  historyOnce:"One previous ISSB screen-out/rejection — you may apply again.",
  historyTwiceNavy:"Screened out / rejected at ISSB twice — not eligible for Navy.",
  historyTwiceOther:"Screened out / rejected at ISSB twice — check the circular's disqualification rules for this force.",
  historyDismissedNavy:"Dismissal / appeal-medical unfit is a disqualifier for Navy.",
  historyDismissedOther:"Dismissal / appeal-medical unfit — verify disqualification rules in the circular.",
  yearsMonths:"{y} years {m} months", yearsOnly:"{y} years", monthsOnly:"{m} months",
  copyHeader:"CadetCheck BD — my eligibility result",
  copyLine:"{force} ({course}): {verdict}",
  copyFooter:"Unofficial check — final decision: official circular & medical board. Criteria checked 16 Dec 2026.",
  cmpAge:"Age", cmpEdu:"Education", cmpHeight:"Height (M / F)", cmpChest:"Chest (M / F)",
  cmpEyes:"Eyesight", cmpDeadline:"Deadline",
  cmpArmyAge:"16.5–21 on the joining date (18–23 serving); 98th relaxed to 23. Next course not announced — this checker assumes joining on 1 Jul 2027",
  cmpNavyAge:"16.5–21 on 1 Jul 2027 (18–23 serving)",
  cmpAfAge:"16.5–22 on 27 Jun 2027",
  cmpArmyEdu:"SSC + HSC GPA 4.50 each (98th relaxed: 4.00 each, combined 8.50)",
  cmpNavyEdu:"Science, Maths + Physics in both; GPA 4.00 each, combined 8.50",
  cmpAfEdu:"GD/technical: Science GPA 4.50 each + A in Physics & Maths. Admin: any group GPA 4.50 each",
  cmpArmyHeight:"5'4\" (1.63 m) / 5'1\" (1.55 m)",
  cmpNavyHeight:"5'4\" (162.5 cm) / 5'1\" (155 cm)",
  cmpAfHeight:"64\" / 63\" GD, 62\" other branches",
  cmpArmyChest:"30\"→32\" / 28\"→30\"",
  cmpNavyChest:"30\"→32\" / 28\"→30\"",
  cmpAfChest:"32\" + 2\" expansion / 28\" + 2\"",
  cmpArmyEyes:"Medical board standard",
  cmpNavyEyes:"6/6 for Executive; relaxed for other branches",
  cmpAfEyes:"6/6 without glasses for GD(P)/GD(N); relaxed otherwise",
  cmpArmyDeadline:"Next course (98th closed 21 Nov 2026)",
  cmpNavyDeadline:"7 Jan 2027",
  cmpAfDeadline:"6 Apr 2027",
  adviceEligible:"You meet every published condition. Apply on the official site below before the deadline, then start preparing for the written test and ISSB.",
  adviceVerify:"You are close, but something above needs confirming against the circular before you pay any fee. Check that one point first.",
  adviceNot:"This course is closed to you on the condition marked below. If another force shows eligible, put your effort there instead of waiting on this one.",
  armyAssumed:"Next Army course is not announced yet. Age here is counted assuming you would join on {date} — if the real joining date moves, a borderline age can flip.",
  ageNearBoundary:"This is within six months of the limit, and the Army joining date is still assumed — treat the age verdict as unconfirmed until the circular is out.",
  ageAssumedTag:"assumed joining date",
  infoNote:"For information"
},
bn:{
  skipLink:"সরাসরি checker-এ যান", brandSub:"ISSB Eligibility Checker", navChecker:"Checker", navCompare:"তুলনা", navSources:"উৎস",
  stripUnofficial:"Unofficial checker — সরকারি ওয়েবসাইট নয়", stripChecked:"Criteria যাচাই:",
  stripOpen:"Navy ও Air Force-এর আবেদন চলছে",
  heroKicker:"Officer cadet ভর্তি · Army, Navy, Air Force",
  heroTitle:"Army, Navy, Air Force — কোথায় আবেদন করতে পারবেন, একবারেই জানুন",
  heroLede:"একটা ছোট form-এ আপনার বয়স, GPA আর উচ্চতা দিন। তিন বাহিনীর জন্য আলাদা result পাবেন — কোথায় আবেদন করতে পারবেন, কোথায় আটকাচ্ছেন, আর ঘাটতি ঠিক কতটুকু।",
  heroStart:"নিজের eligibility check করুন", heroSample:"Sample result দেখুন",
  heroNote:"মাত্র ২ মিনিট লাগবে · Login লাগবে না · আপনার তথ্য এই browser-এর বাইরে যাবে না",
  metaForces:"আপনার তথ্য দিন", metaCriteria:"তিন বাহিনীর result আলাদা করে দেখুন", metaLangs:"Official site-এ গিয়ে আবেদন করুন",
  inputSummary:"আপনার তথ্য — জন্ম {dob} · SSC {ssc} · HSC {hsc} · উচ্চতা {height} · ওজন {weight} kg · বুকের মাপ {chest}", hscPendingShort:"ফলাফল বাকি",
  noticeTitle:"কোন কোর্সে এখন আবেদন চলছে?", noticeChecked:"যাচাই: 16 Dec 2026", officialSite:"Official site-এ যান",
  checkerTitle:"আপনার তথ্য দিন",
  checkerSub:"মাত্র তিনটি ছোট ধাপ। জন্ম তারিখ আর উচ্চতা ঠিকমতো দিন — এই দুটোতেই সবচেয়ে বেশি ভুল হয়।",
  resultTitle:"আপনার result",
  step1Label:"ধাপ ১/৩ · ব্যক্তিগত", step2Label:"ধাপ ২/৩ · শিক্ষা", step3Label:"ধাপ ৩/৩ · শারীরিক",
  s1Title:"ব্যক্তিগত তথ্য", s1Sub:"বয়স আজকের তারিখ ধরে হিসাব হয় না, প্রতিটি কোর্সের cutoff তারিখে হিসাব হয় — সেজন্যই জন্ম তারিখটা লাগছে।",
  dobLabel:"জন্ম তারিখ", dobHint:"SSC সার্টিফিকেট দেখে হুবহু বসান। Affidavit দিয়ে বদলানো তারিখ গ্রহণ করা হয় না।",
  genderLabel:"লিঙ্গ", male:"পুরুষ", female:"নারী",
  maritalLabel:"বৈবাহিক অবস্থা", selectOne:"নির্বাচন করুন", unmarried:"অবিবাহিত", married:"বিবাহিত", divorced:"তালাকপ্রাপ্ত / বিধবা",
  citizenLabel:"বাংলাদেশের নাগরিক?", yes:"হ্যাঁ", no:"না", unsure:"নিশ্চিত নই",
  servingLabel:"বর্তমানে সশস্ত্র বাহিনীতে কর্মরত?",
  servingHint:"কর্মরতদের জন্য Army ও Navy-তে বয়সসীমা 18–23 বছর।",
  s2Title:"শিক্ষাগত যোগ্যতা", s2Sub:"SSC আর HSC-র result mark sheet-এ যেমন আছে, ঠিক তেমনই বসান।",
  curriculumLabel:"শিক্ষাক্রম", national:"জাতীয় শিক্ষাক্রম (SSC/HSC)", englishMed:"English medium (O/A Level)",
  sscLabel:"SSC GPA", hscLabel:"HSC GPA", hscStatusLabel:"HSC ফলাফল",
  hscPassed:"প্রকাশিত হয়েছে", hscAppearing:"পরীক্ষার্থী / ফলাফল বাকি",
  groupLabel:"বিভাগ (HSC)", science:"বিজ্ঞান (Science)", humanities:"মানবিক (Humanities)", business:"ব্যবসায় শিক্ষা (Business)",
  physMathLabel:"SSC ও HSC — দুটোতেই Physics ও Maths ছিল?",
  gradeALabel:"Physics ও Maths-এ 'A' grade আছে (SSC ও HSC দুটোতেই)?",
  gradeAHint:"Air Force-এর GD(P), GD(N) ও technical branch-গুলোর জন্য এটি বাধ্যতামূলক।",
  englishTitle:"English medium-এর জন্য grade-ভিত্তিক শর্ত",
  englishBody:"O/A Level-এর ক্ষেত্রে GPA দিয়ে হিসাব হয় না — প্রতিটি বাহিনীর আলাদা grade শর্ত থাকে। Result-এ প্রতিটি বাহিনীর grade শর্ত দেখানো হবে এবং verdict হবে “যাচাই প্রয়োজন”, যাতে আপনি নিজের grade মিলিয়ে দেখতে পারেন।",
  s3Title:"শারীরিক তথ্য", s3Sub:"পারলে ঠিকমতো মেপে নিন। Medical board-এ আবার মাপা হবে, আর সেটাই চূড়ান্ত।",
  heightLabel:"উচ্চতা", feet:"Feet", inch:"Inch", weightLabel:"ওজন (kg)",
  chestNormalLabel:"বুকের মাপ — স্বাভাবিক (inch)", chestExpandedLabel:"বুকের মাপ — ফুলিয়ে (inch)", chestNormalHint:"স্বাভাবিকভাবে শ্বাস ছেড়ে, বুক না ফুলিয়ে মাপুন।", chestExpandedHint:"গভীর শ্বাস নিয়ে বুক যতটা পারেন ফুলিয়ে মাপুন। স্বাভাবিক মাপের চেয়ে কমপক্ষে 2 inch বেশি হতে হবে।",
  glassesLabel:"চোখে চশমা লাগে?", eyesightLabel:"চশমা পরে দৃষ্টিশক্তি",
  eyeCorrected:"চশমা পরে 6/6", eyeWorse:"চশমা পরেও 6/6-এর কম", eyeUnknown:"জানি না",
  issbPrevLabel:"আগে ISSB থেকে screened out / rejected হয়েছেন?",
  issbNever:"কখনো না", issbOnce:"একবার", issbTwice:"দুইবার বা তার বেশি",
  dismissedLabel:"কখনো বরখাস্ত, বা appeal medical board-এ অযোগ্য ঘোষিত হয়েছেন?",
  back:"← পেছনে", next:"পরের ধাপ →", reset:"সব মুছুন", checkBtn:"আমার result দেখুন", stickyCheck:"Eligibility check করুন",
  staleNote:"আপনি তথ্য বদলেছেন — নতুন result পেতে আবার check করুন।",
  copyResult:"Result copy করুন", downloadResult:"Result save করুন (.txt)", editInputs:"তথ্য বদলে আবার check করুন",
  compareTitle:"তিন বাহিনীর শর্ত পাশাপাশি",
  compareSub:"বয়স, GPA, উচ্চতা — পার্থক্যগুলো এক জায়গায়। বিস্তারিত শর্তের জন্য official circular-ই চূড়ান্ত, এটা শুধু মিলিয়ে দেখার জন্য।",
  cmpCriterion:"শর্ত",
  trustTitle:"তথ্য কোথা থেকে, আর কতটা ভরসা করবেন", trustSub:"সব criteria শেষবার যাচাই করা হয়েছে 16 Dec 2026 তারিখে।",
  officialPortals:"Official portal", disclaimerTitle:"Disclaimer",
  disclaimerBody:"এটি সরকারি ওয়েবসাইট নয়, কাউকে select-ও করতে পারে না। এটা শুধু আপনার তথ্য প্রকাশিত শর্তের সঙ্গে মিলিয়ে দেখায়। বাকিটা লিখিত পরীক্ষা, ISSB আর medical board-এর হাতে — তাই আবেদন আর ফি দেওয়ার আগে official circular নিজে পড়ে নিন।",
  privacyTitle:"Privacy",
  privacyBody:"Account খোলার কিছু নেই। সব হিসাব এই browser-এই হয়; আপনার তথ্য কোথাও পাঠানো বা সংরক্ষণ করা হয় না। শুধু ভাষার পছন্দটা এই device-এ মনে রাখা হয়।",
  footerLine:"CadetCheck BD — ISSB eligibility checker, বাংলাদেশের officer cadet প্রার্থীদের জন্য।", footerChecked:"Criteria শেষ যাচাই: 16 Dec 2026",
  openBadge:"আবেদন চলছে", nextBadge:"পরের কোর্স", closedBadge:"বন্ধ",
  deadlineOn:"শেষ তারিখ {date}", daysLeft:"আর {n} দিন বাকি", lastDay:"আজই শেষ দিন",
  closedOn:"আবেদন শেষ {date} · পরের কোর্সের standard শর্তে check হবে",
  armyCourse:"BMA Long Course", navyCourse:"Officer Cadet 2027-B (2nd Group)", afCourse:"96 BAFA Course",
  armyMeta:"Officer Cadet — regular commission",
  navyMeta:"Executive, Engineering, Electrical ও Supply branch",
  afMeta:"GD(P), GD(N), Logistics/ATC/ADWC/Meteorology, Admin",
  errStep:"চালিয়ে যেতে highlighted ঘরটা পূরণ করুন।",
  errAll:"একটা ঘরে সমস্যা আছে — সেটাতেই নিয়ে যাওয়া হয়েছে।",
  errDob:"জন্ম তারিখটা দিন — SSC সার্টিফিকেটে যেমন আছে, হুবহু তেমন।",
  errGender:"লিঙ্গ বেছে নিন — পুরুষ ও নারীর উচ্চতা আর বুকের মাপের শর্ত আলাদা।",
  errMarital:"বৈবাহিক অবস্থা বেছে নিন।",
  errCitizen:"বাংলাদেশের নাগরিক কিনা, সেটা জানান।",
  errServing:"বর্তমানে সশস্ত্র বাহিনীতে কর্মরত কিনা, সেটা জানান।",
  errSsc:"SSC GPA বসান, 0 থেকে 5-এর মধ্যে — যেমন 4.83।",
  errHsc:"HSC GPA বসান, 0 থেকে 5-এর মধ্যে — ফলাফল বাকি থাকলে উপরে সেটা বেছে নিন।",
  errGroup:"HSC-র বিভাগ বেছে নিন (বিজ্ঞান, মানবিক বা ব্যবসায় শিক্ষা)।",
  errPhysMath:"SSC ও HSC দুটোতেই Physics ও Maths ছিল কিনা, সেটা জানান।",
  errGradeA:"Physics ও Maths-এর grade-এর কথা জানান — মনে না থাকলে “নিশ্চিত নই” বেছে নিন।",
  errHeight:"উচ্চতা বসান — feet আর inch-এ, অথবা cm বেছে নিয়ে।",
  errWeight:"ওজন বসান, kg-তে।",
  errChestNormal:"বুকের স্বাভাবিক মাপ বসান, inch-এ।",
  errChestExpanded:"বুক ফুলিয়ে মাপটা বসান, inch-এ।",
  errChestOrder:"ফুলিয়ে মাপ স্বাভাবিক মাপের চেয়ে কম হতে পারে না — দুটো সংখ্যা আবার দেখুন।",
  errGlasses:"চোখে চশমা লাগে কিনা, সেটা জানান।",
  errEyesight:"চশমা পরে দৃষ্টিশক্তি বেছে নিন — নিশ্চিত না হলে “জানি না” বেছে নিন।",
  errIssbPrev:"আগে ISSB থেকে screened out / rejected হয়েছেন কিনা, সেটা জানান।",
  errDismissed:"বরখাস্তের প্রশ্নটার উত্তর দিন — কখনো না হয়ে থাকলে “না” বেছে নিন।",
  stPass:"ঠিক আছে", stFail:"ঘাটতি", stWarn:"যাচাই বাকি", stInfo:"তথ্য",
  maritalHint:"তিন বাহিনীতেই প্রার্থীকে অবিবাহিত হতে হয়।",
  gpaHint:"Mark sheet-এ যেমন আছে, 0 থেকে 5-এর মধ্যে বসান।",
  hscStatusHint:"ফলাফল বাকি থাকলে সেটাই বেছে নিন — GPA ছাড়াই বাকি শর্ত check হবে।",
  groupHint:"HSC-তে যে বিভাগে পড়েছেন, সেটা বেছে নিন।",
  heightHint:"খালি পায়ে, দেয়ালের সঙ্গে সোজা হয়ে দাঁড়িয়ে মাপুন।",
  weightHint:"বাসার scale-এ মাপা ওজনই চলবে।",
  eyesightHint:"নিশ্চিত না হলে “জানি না” বেছে নিন — result-এ বলে দেওয়া হবে কী যাচাই করতে হবে।",
  issbPrevHint:"আগে কখনো ISSB-তে না গিয়ে থাকলে “কখনো না” বেছে নিন।",
  copied:"Result copy হয়েছে", copyFailed:"Copy হয়নি — Save ব্যবহার করুন",
  summaryEligible:"তিন বাহিনীর মধ্যে {n}টিতে আবেদন করতে পারবেন",
  summaryNone:"এখন কোনো বাহিনীতেই আবেদন করা যাবে না",
  summarySub:"{e}টিতে eligible · {v}টিতে যাচাই বাকি · {x}টিতে এখন হবে না। সিদ্ধান্ত নেওয়ার আগে প্রতিটি বাহিনীর card পড়ুন — আর মনে রাখুন, শেষ কথা circular আর medical board-এরই।",
  verdictEligible:"Eligible — আবেদন করতে পারবেন", verdictNot:"এখন আবেদন করা যাবে না", verdictVerify:"একটা বিষয় যাচাই বাকি",
  applyBtn:"Official site-এ আবেদন করুন", applyNext:"Official site দেখুন (পরের কোর্স)",
  critAge:"বয়স", critCitizen:"নাগরিকত্ব ও বৈবাহিক অবস্থা", critEducation:"শিক্ষা",
  critHeight:"উচ্চতা", critWeight:"ওজন", critChest:"বুকের মাপ", critEyes:"দৃষ্টিশক্তি", critHistory:"ISSB / চাকরির ইতিহাস",
  ageOn:"{date} (cutoff) তারিখে বয়স: {age}। প্রয়োজন: {range}।",
  ageOver:"সীমার চেয়ে {gap} বেশি।", ageUnder:"সর্বনিম্ন বয়সের চেয়ে {gap} কম — {date} তারিখে পূর্ণ হবে।",
  ageRelaxedArmy:"Standard সীমার বেশি, তবে 98th কোর্সে বয়স 23 পর্যন্ত শিথিল ছিল — পরের circular-এও এমন হয় কিনা দেখুন।",
  citizenOk:"বাংলাদেশের নাগরিক, অবিবাহিত।",
  citizenFail:"অবিবাহিত বাংলাদেশি নাগরিক হতে হবে।",
  marriedFail:"প্রার্থীকে অবিবাহিত হতে হবে।",
  gpaLine:"SSC {ssc} · HSC {hsc}। প্রয়োজন: {req}।",
  gpaPending:"SSC {ssc} · HSC ফলাফল বাকি। প্রয়োজন: {req}। HSC ফলাফলের পর চূড়ান্ত verdict।",
  gpaEachShort:"{exam} GPA {gap} কম।", gpaCombinedShort:"সম্মিলিত GPA {gap} কম ({need}-এর মধ্যে {have})।",
  armyGpaReq:"প্রতিটিতে GPA 4.50 (standard)",
  armyRelaxed:"Standard 4.50-এর কম, তবে 98th কোর্সের শিথিল শর্ত (প্রতিটিতে 4.00 + সম্মিলিত 8.50) পূরণ হয়। পরের circular-এ যাচাই করুন।",
  navyGpaReq:"দুটোতেই Maths + Physicsসহ বিজ্ঞান, প্রতিটিতে GPA 4.00, সম্মিলিত 8.50",
  navyGroupFail:"Navy-তে SSC ও HSC দুটোতেই বিজ্ঞান বিভাগ লাগবে।",
  navySubjectFail:"SSC ও HSC দুটোতেই Maths ও Physics থাকতে হবে।",
  afEduReq:"প্রতিটিতে GPA 4.50",
  afBranchFit:"যে branch-এ fit: {branches}",
  afBranchPossible:"যাচাইয়ের পর সম্ভব: {branches}",
  afNoBranch:"এখনো কোনো branch মিলছে না — নিচের fail করা শর্তগুলো দেখুন।",
  afScienceNeeded:"GD(P), GD(N) ও technical branch-এ Physics ও Maths-এ 'A' gradeসহ বিজ্ঞান লাগবে; Admin-এ যেকোনো বিভাগে প্রতিটিতে GPA 4.50 হলেই হবে।",
  afGradeAFail:"GD(P), GD(N) ও technical branch-এর জন্য Physics ও Maths-এ 'A' grade বাধ্যতামূলক।",
  afGradeAUnsure:"Physics ও Maths-এর grade নিশ্চিত করুন — GD(P), GD(N) ও technical branch-এর জন্য দুটোতেই 'A' লাগবে।",
  englishEdu:"English medium — নিজের grade এই শর্তের সঙ্গে মেলান: {rule}",
  armyEnglishRule:"O Level: 6 বিষয়ে 2টি A, 3টি B, 1টি C; A Level: 2 বিষয়ে B।",
  navyEnglishRule:"O Level: 6 বিষয়ে 2টি A + 4টি B; A Level: Physics ও Mathsসহ 3 বিষয়ে B।",
  afEnglishRule:"GD/technical: O Level-এ Physics ও Mathsসহ 5 বিষয়ে B, A Level-এ Physics ও Maths-এ B। Admin: O Level-এ 5 বিষয়ে B, A Level-এ 2 বিষয়ে B।",
  heightLine:"আপনার উচ্চতা: {have}। সর্বনিম্ন: {need}।",
  heightShort:"{gap} কম।",
  afHeightNote:"নারীদের GD branch-এ {gd}, অন্য branch-এ {other} লাগবে।",
  weightLine:"আপনার ওজন: {have} kg। সর্বনিম্ন: {need} kg।",
  weightShort:"{gap} kg কম।",
  afWeight:"আপনার ওজন: {have} kg। Air Force নির্দিষ্ট কোনো সর্বনিম্ন ওজন প্রকাশ করে না — medical-এ বয়স ও উচ্চতার chart-এর সঙ্গে মিলিয়ে দেখা হয়। তাই এটা এখানে আপনার verdict আটকাচ্ছে না।",
  chestLine:"আপনার বুকের মাপ: স্বাভাবিক {normal}\" / ফুলিয়ে {expanded}\"। প্রয়োজন: {needNormal}\" / {needExpanded}\"।",
  chestNormalShort:"স্বাভাবিক মাপ {gap}\" কম।",
  chestExpandedShort:"ফুলিয়ে মাপ {gap}\" কম।",
  chestExpansionShort:"ফোলানো যায় {gap}\" — কমপক্ষে 2\" লাগবে।",
  eyesOk:"চশমা লাগে না — এই check-এ 6/6 শর্ত পূরণ।",
  eyesGlassesArmy:"চশমা লাগে — দৃষ্টিশক্তির চূড়ান্ত শর্ত medical board-এ নিশ্চিত হবে।",
  eyesGlassesNavy:"Executive branch-এ 6/6 দৃষ্টিশক্তি লাগবে; অন্য branch-এ শিথিল শর্ত আছে — নিজের branch-এরটা যাচাই করুন।",
  eyesGlassesAF:"GD(P) ও GD(N)-এ চশমা ছাড়া 6/6 লাগবে; অন্য branch-এ শিথিল শর্ত আছে — যাচাই করুন।",
  eyesWorse:"চশমা পরেও 6/6-এর কম — medical-এর দৃষ্টিশক্তির শর্তে আটকাতে পারেন। চোখের বিশেষজ্ঞ ও circular দিয়ে যাচাই করুন।",
  historyOk:"আগের ISSB rejection বা বরখাস্তের তথ্য নেই।",
  historyOnce:"একবার ISSB থেকে screened out/rejected — আবার আবেদন করা যাবে।",
  historyTwiceNavy:"ISSB থেকে দুইবার screened out/rejected — Navy-তে eligible নন।",
  historyTwiceOther:"ISSB থেকে দুইবার screened out/rejected — এই বাহিনীর circular-এ অযোগ্যতার শর্ত দেখুন।",
  historyDismissedNavy:"বরখাস্ত / appeal medical-এ অযোগ্য হলে Navy-তে আবেদন করা যায় না।",
  historyDismissedOther:"বরখাস্ত / appeal medical-এ অযোগ্য — circular-এ অযোগ্যতার শর্ত যাচাই করুন।",
  yearsMonths:"{y} বছর {m} মাস", yearsOnly:"{y} বছর", monthsOnly:"{m} মাস",
  copyHeader:"CadetCheck BD — আমার eligibility result",
  copyLine:"{force} ({course}): {verdict}",
  copyFooter:"Unofficial check — চূড়ান্ত সিদ্ধান্ত: official circular ও medical board। Criteria checked 16 Dec 2026।",
  cmpAge:"বয়স", cmpEdu:"শিক্ষা", cmpHeight:"উচ্চতা (পুরুষ / নারী)", cmpChest:"বুকের মাপ (পুরুষ / নারী)",
  cmpEyes:"দৃষ্টিশক্তি", cmpDeadline:"শেষ তারিখ",
  cmpArmyAge:"যোগদানের তারিখে 16.5–21 (কর্মরত 18–23); 98th-এ 23 পর্যন্ত শিথিল ছিল। পরের কোর্স ঘোষণা হয়নি — এখানে যোগদান 1 Jul 2027 ধরে হিসাব করা হয়েছে",
  cmpNavyAge:"1 Jul 2027 তারিখে 16.5–21 (কর্মরত 18–23)",
  cmpAfAge:"27 Jun 2027 তারিখে 16.5–22",
  cmpArmyEdu:"SSC + HSC প্রতিটিতে GPA 4.50 (98th শিথিল: প্রতিটিতে 4.00, সম্মিলিত 8.50)",
  cmpNavyEdu:"বিজ্ঞান, দুটোতেই Maths + Physics; প্রতিটিতে GPA 4.00, সম্মিলিত 8.50",
  cmpAfEdu:"GD/technical: বিজ্ঞানে প্রতিটিতে GPA 4.50 + Physics ও Maths-এ A। Admin: যেকোনো বিভাগে প্রতিটিতে GPA 4.50",
  cmpArmyHeight:"5'4\" (1.63 m) / 5'1\" (1.55 m)",
  cmpNavyHeight:"5'4\" (162.5 cm) / 5'1\" (155 cm)",
  cmpAfHeight:"64\" / GD-তে 63\", অন্য branch-এ 62\"",
  cmpArmyChest:"30\"→32\" / 28\"→30\"",
  cmpNavyChest:"30\"→32\" / 28\"→30\"",
  cmpAfChest:"32\" + 2\" ফোলানো / 28\" + 2\"",
  cmpArmyEyes:"Medical board-এর শর্ত অনুযায়ী",
  cmpNavyEyes:"Executive-এ 6/6; অন্য branch-এ শিথিল",
  cmpAfEyes:"GD(P)/GD(N)-এ চশমা ছাড়া 6/6; অন্যথায় শিথিল",
  cmpArmyDeadline:"পরের কোর্স (98th শেষ 21 Nov 2026)",
  cmpNavyDeadline:"7 Jan 2027",
  cmpAfDeadline:"6 Apr 2027",
  adviceEligible:"প্রকাশিত সব শর্তই আপনার পূরণ হচ্ছে। শেষ তারিখের আগেই নিচের official site থেকে আবেদন করুন, তারপর লিখিত পরীক্ষা আর ISSB-র প্রস্তুতি নিন।",
  adviceVerify:"আপনি কাছাকাছি আছেন, তবে উপরের একটা বিষয় circular দিয়ে নিশ্চিত না করে ফি দেবেন না। আগে ওই একটা point যাচাই করুন।",
  adviceNot:"নিচে চিহ্নিত শর্তটার কারণে এই কোর্সে আপনার আবেদন হবে না। অন্য কোনো বাহিনীতে eligible দেখালে, এটার আশায় বসে না থেকে সেখানেই চেষ্টা দিন।",
  armyAssumed:"Army-র পরের কোর্স এখনো ঘোষণা হয়নি। এখানে বয়স হিসাব করা হয়েছে {date} তারিখে যোগদান ধরে — আসল তারিখ বদলালে সীমার কাছাকাছি বয়সের verdict-ও বদলে যেতে পারে।",
  ageNearBoundary:"বয়সটা সীমার ছয় মাসের মধ্যে, আর Army-র যোগদানের তারিখটাও এখনো অনুমান — circular না আসা পর্যন্ত বয়সের verdict নিশ্চিত ধরে নেবেন না।",
  ageAssumedTag:"অনুমান করা যোগদানের তারিখ",
  infoNote:"জানার জন্য"
}};
function t(key, vars){
  var s = (I18N[LANG] && I18N[LANG][key]) || I18N.en[key] || key;
  if(vars) for(var k in vars) s = s.split("{"+k+"}").join(vars[k]);
  return s;
}
var MONTHS = {
  en:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
  bn:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]
};
function fmtDate(d){ return d.getDate()+" "+MONTHS[LANG][d.getMonth()]+" "+d.getFullYear(); }
function num(n, dec){ return Number(n).toFixed(dec==null?2:dec).replace(/\.?0+$/,""); }
function fmtHeight(inches){
  var ft = Math.floor(inches/12), inch = inches - ft*12;
  var cm = Math.round(inches*2.54*10)/10;
  return ft+"'"+num(inch,1)+"\" ("+num(cm,1)+" cm)";
}
function fmtDuration(y,m){
  if(LANG==="en"){
    var parts=[];
    if(y>0) parts.push(y+(y===1?" year":" years"));
    if(m>0||y===0) parts.push(Math.max(m,y===0?1:0)+(Math.max(m,1)===1?" month":" months"));
    return parts.join(" ");
  }
  if(y>0 && m>0) return t("yearsMonths",{y:y,m:m});
  if(y>0) return t("yearsOnly",{y:y});
  return t("monthsOnly",{m:Math.max(m,1)});
}
function diffYMD(from,to){ /* whole years+months from->to (to>=from) */
  var y = to.getFullYear()-from.getFullYear(), m = to.getMonth()-from.getMonth(), d = to.getDate()-from.getDate();
  if(d<0) m--;
  if(m<0){ y--; m+=12; }
  return {y:y,m:m};
}
function addYearsMonths(d,y,m){
  var r = new Date(d.getFullYear()+y, d.getMonth()+m, d.getDate());
  return r;
}
function addMonths(d,m){ return new Date(d.getFullYear(), d.getMonth()+m, d.getDate()); }
"use strict";
/* ================= rules data (per course — update numbers when a new circular lands) ================= */
var FORCES = [
  { id:"army", name:"Army", courseKey:"armyCourse", metaKey:"armyMeta",
    cutoff:new Date(2027,6,1), deadline:null, closedDate:new Date(2026,10,21),
    portal:"https://join.army.mil.bd" },
  { id:"navy", name:"Navy", courseKey:"navyCourse", metaKey:"navyMeta",
    cutoff:new Date(2027,6,1), deadline:new Date(2027,0,7), closedDate:null,
    portal:"https://joinnavy.navy.mil.bd" },
  { id:"af", name:"Air Force", courseKey:"afCourse", metaKey:"afMeta",
    cutoff:new Date(2027,5,27), deadline:new Date(2027,3,6), closedDate:null,
    portal:"https://joinairforce.baf.mil.bd" }
];
function esc(s){ return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];}); }
function $(id){ return document.getElementById(id); }
function radioVal(name){ var el=document.querySelector('input[name="'+name+'"]:checked'); return el?el.value:""; }
function setRadio(name,val){ document.querySelectorAll('input[name="'+name+'"]').forEach(function(el){ el.checked = el.value===val; }); }
function daysUntil(date){
  var now=new Date(); var start=new Date(now.getFullYear(),now.getMonth(),now.getDate());
  return Math.round((date-start)/86400000);
}
function badgeFor(force){
  if(force.id==="army") return {cls:"badge-next", text:t("nextBadge")};
  var d=daysUntil(force.deadline);
  if(d<0) return {cls:"badge-closed", text:t("closedBadge")};
  return {cls:"badge-open", text:t("openBadge")};
}
function deadlineLine(force){
  if(force.id==="army") return t("closedOn",{date:fmtDate(force.closedDate)});
  var d=daysUntil(force.deadline);
  var base=t("deadlineOn",{date:fmtDate(force.deadline)});
  if(d>0) return base+" · "+t("daysLeft",{n:d});
  if(d===0) return base+" · "+t("lastDay");
  return base;
}
function deadlineParts(force){
  if(force.id==="army") return {main:t("closedOn",{date:fmtDate(force.closedDate)}), chip:null, chipCls:""};
  var d=daysUntil(force.deadline);
  var main=t("deadlineOn",{date:fmtDate(force.deadline)});
  if(d>0) return {main:main, chip:t("daysLeft",{n:d}), chipCls:""};
  if(d===0) return {main:main, chip:t("lastDay"), chipCls:""};
  return {main:main, chip:t("closedBadge"), chipCls:" days-chip-closed"};
}
function renderForceCards(){
  $("forceCards").innerHTML = FORCES.map(function(f){
    var b=badgeFor(f);
    /* keep a parenthetical like "(2nd Group)" on one line when the course
       name wraps; deadline date and days-remaining read as separate pieces */
    var course=esc(t(f.courseKey)).replace(/\(([^)]*)\)/,'<span class="nowrap">($1)</span>');
    var dp=deadlineParts(f);
    var deadline='<span>'+esc(dp.main)+'</span>'
      +(dp.chip?'<span class="days-chip'+dp.chipCls+'">'+esc(dp.chip)+'</span>':"");
    return '<div class="notice-row force-'+f.id+'">'
      +'<span class="force-bar" aria-hidden="true"></span>'
      +'<h3 class="force-name">'+f.name+'</h3>'
      +'<span class="force-course">'+course+'</span>'
      +'<span class="badge '+b.cls+'">'+esc(b.text)+'</span>'
      +'<div class="notice-meta"><p class="notice-branch">'+esc(t(f.metaKey))+'</p>'
      +'<p class="notice-deadline">'+deadline+'</p>'
      +'<a class="notice-link" href="'+f.portal+'" target="_blank" rel="noopener">'
      +'<span class="notice-link-label">'+esc(t("officialSite"))+' <span class="link-arrow" aria-hidden="true">↗</span></span>'
      +'<span class="notice-link-domain">'+esc(f.portal.replace("https://",""))+'</span></a></div>'
      +'</div>';
  }).join("");
}
var COMPARE_ROWS=[
  ["cmpAge","cmpArmyAge","cmpNavyAge","cmpAfAge"],
  ["cmpEdu","cmpArmyEdu","cmpNavyEdu","cmpAfEdu"],
  ["cmpHeight","cmpArmyHeight","cmpNavyHeight","cmpAfHeight"],
  ["cmpChest","cmpArmyChest","cmpNavyChest","cmpAfChest"],
  ["cmpEyes","cmpArmyEyes","cmpNavyEyes","cmpAfEyes"],
  ["cmpDeadline","cmpArmyDeadline","cmpNavyDeadline","cmpAfDeadline"]
];
function renderCompare(){
  var names=["Army","Navy","Air Force"];
  document.querySelector("#compareTable tbody").innerHTML = COMPARE_ROWS.map(function(r){
    return "<tr><th>"+esc(t(r[0]))+"</th>"+[1,2,3].map(function(i){
      return '<td data-force="'+names[i-1]+'">'+esc(t(r[i]))+"</td>";
    }).join("")+"</tr>";
  }).join("");
}

/* ================= form state ================= */
var currentStep=1, heightUnit="ft", lastResults=null, lastInput=null;
function syncConditionals(){
  var curriculum=radioVal("curriculum")||"national";
  $("nationalFields").classList.toggle("hidden",curriculum!=="national");
  $("englishInfo").classList.toggle("hidden",curriculum!=="english");
  var science=$("group").value==="science";
  $("scienceQ1").classList.toggle("hidden",!science);
  $("scienceQ2").classList.toggle("hidden",!science);
  $("hscGpaField").classList.toggle("hidden",$("hscStatus").value==="appearing");
  $("eyesightField").classList.toggle("hidden",radioVal("glasses")!=="yes");
  $("heightFtInputs").classList.toggle("hidden",heightUnit!=="ft");
  $("heightCmInputs").classList.toggle("hidden",heightUnit!=="cm");
  $("unitFt").setAttribute("aria-pressed",heightUnit==="ft"?"true":"false");
  $("unitCm").setAttribute("aria-pressed",heightUnit==="cm"?"true":"false");
}
function goStep(n,focusTitle){
  currentStep=n;
  document.querySelectorAll(".step-panel").forEach(function(p){
    p.classList.toggle("active",Number(p.getAttribute("data-step"))===n);
  });
  document.querySelectorAll("[data-step-btn]").forEach(function(b){
    var s=Number(b.getAttribute("data-step-btn"));
    b.classList.toggle("current",s===n);
    b.classList.toggle("done",s<n);
    if(s===n) b.setAttribute("aria-current","step"); else b.removeAttribute("aria-current");
  });
  $("backBtn").classList.toggle("hidden",n===1);
  $("nextBtn").classList.toggle("hidden",n===3);
  $("checkBtn").classList.toggle("hidden",n!==3);
  $("formError").classList.remove("show");
  if(focusTitle){ var tEl=$("stepTitle"+n); if(tEl) tEl.focus({preventScroll:true}); }
}
function markInvalid(id,bad){
  var el=$(id); if(el) el.setAttribute("aria-invalid",bad?"true":"false");
}
function markSegInvalid(name,bad){
  var el=document.querySelector('[data-seg="'+name+'"]');
  if(el) el.classList.toggle("invalid",bad);
}
function numVal(id){ var v=parseFloat($(id).value); return isNaN(v)?null:v; }
var firstErrorMsg="";
function validateStep(step){
  var ok=true;
  function need(cond,mark,errKey){
    if(!cond){ ok=false; if(!firstErrorMsg) firstErrorMsg=t(errKey); }
    mark(!cond);
  }
  if(step===1){
    var dob=$("dob").value;
    need(!!dob && !isNaN(Date.parse(dob)),function(b){markInvalid("dob",b);},"errDob");
    need(!!radioVal("gender"),function(b){markSegInvalid("gender",b);},"errGender");
    need(!!$("marital").value,function(b){markInvalid("marital",b);},"errMarital");
    need(!!radioVal("citizen"),function(b){markSegInvalid("citizen",b);},"errCitizen");
    need(!!radioVal("serving"),function(b){markSegInvalid("serving",b);},"errServing");
  }
  if(step===2 && (radioVal("curriculum")||"national")==="national"){
    var ssc=numVal("sscGpa");
    need(ssc!==null&&ssc>0&&ssc<=5,function(b){markInvalid("sscGpa",b);},"errSsc");
    if($("hscStatus").value==="passed"){
      var hsc=numVal("hscGpa");
      need(hsc!==null&&hsc>0&&hsc<=5,function(b){markInvalid("hscGpa",b);},"errHsc");
    }
    need(!!$("group").value,function(b){markInvalid("group",b);},"errGroup");
    if($("group").value==="science"){
      need(!!radioVal("physMath"),function(b){markSegInvalid("physMath",b);},"errPhysMath");
      need(!!radioVal("gradeA"),function(b){markSegInvalid("gradeA",b);},"errGradeA");
    }
  }
  if(step===3){
    if(heightUnit==="ft"){
      var ft=numVal("heightFt"), inch=numVal("heightIn");
      var heightOk=ft!==null&&ft>=3&&ft<=7&&Math.floor(ft)===ft&&inch!==null&&inch>=0&&inch<12;
      need(heightOk,function(b){markInvalid("heightFt",b);},"errHeight");
      markInvalid("heightIn",!(inch!==null&&inch>=0&&inch<12));
    }else{
      var cm=numVal("heightCm");
      need(cm!==null&&cm>=120&&cm<=220,function(b){markInvalid("heightCm",b);},"errHeight");
    }
    var w=numVal("weight");
    need(w!==null&&w>=30&&w<=150,function(b){markInvalid("weight",b);},"errWeight");
    var cn=numVal("chestNormal"), ce=numVal("chestExpanded");
    need(cn!==null&&cn>=20&&cn<=50,function(b){markInvalid("chestNormal",b);},"errChestNormal");
    var ceInRange=ce!==null&&ce>=20&&ce<=55;
    var ceOrder=ceInRange&&(cn===null||ce>=cn);
    need(ceOrder,function(b){markInvalid("chestExpanded",b);},
         ceInRange&&cn!==null&&ce<cn?"errChestOrder":"errChestExpanded");
    need(!!radioVal("glasses"),function(b){markSegInvalid("glasses",b);},"errGlasses");
    if(radioVal("glasses")==="yes")
      need(!!$("eyesight").value,function(b){markInvalid("eyesight",b);},"errEyesight");
    need(!!$("issbPrev").value,function(b){markInvalid("issbPrev",b);},"errIssbPrev");
    need(!!radioVal("dismissed"),function(b){markSegInvalid("dismissed",b);},"errDismissed");
  }
  return ok;
}
function readInput(){
  var parts=$("dob").value.split("-");
  var heightInches = heightUnit==="ft"
    ? numVal("heightFt")*12+numVal("heightIn")
    : numVal("heightCm")/2.54;
  return {
    dob:new Date(Number(parts[0]),Number(parts[1])-1,Number(parts[2])),
    gender:radioVal("gender"), marital:$("marital").value,
    citizen:radioVal("citizen")==="yes", serving:radioVal("serving")==="yes",
    curriculum:radioVal("curriculum")||"national",
    ssc:numVal("sscGpa"), hsc:$("hscStatus").value==="passed"?numVal("hscGpa"):null,
    hscPending:$("hscStatus").value==="appearing",
    group:$("group").value, physMath:radioVal("physMath"), gradeA:radioVal("gradeA"),
    heightInches:heightInches, weight:numVal("weight"),
    chestNormal:numVal("chestNormal"), chestExpanded:numVal("chestExpanded"),
    glasses:radioVal("glasses")==="yes", eyesight:$("eyesight").value,
    issbPrev:Number($("issbPrev").value||0), dismissed:radioVal("dismissed")==="yes"
  };
}

/* ================= evaluation ================= */
function crit(status,labelKey,detail){ return {status:status,label:t(labelKey),detail:detail}; }
function gapSpan(text,warn){ return ' <span class="'+(warn?"gap-warn":"gap")+'">'+esc(text)+"</span>"; }

function ageCrit(inp,force,minY,minM,maxY,relaxedMaxY,assumed){
  var cutoff=force.cutoff;
  var age=diffYMD(inp.dob,cutoff);
  var range=fmtDuration(minY,minM)+" – "+fmtDuration(maxY,0);
  var base=t("ageOn",{date:fmtDate(cutoff)+(assumed?" ("+t("ageAssumedTag")+")":""),
                      age:fmtDuration(age.y,age.m),range:range});
  var minDate=addYearsMonths(inp.dob,minY,minM);
  var maxDate=addYearsMonths(inp.dob,maxY,0);
  /* Army joining date is assumed: within 6 months of either limit, a plausible
     shift in the real date would flip the verdict, so it stays "verify". */
  function nearBoundary(){
    return assumed && (addMonths(minDate,6)>=cutoff && cutoff>=addMonths(minDate,-6)
                    || addMonths(maxDate,6)>=cutoff && cutoff>=addMonths(maxDate,-6));
  }
  if(cutoff<minDate){
    var g=diffYMD(cutoff,minDate);
    var under=esc(base)+gapSpan(t("ageUnder",{gap:fmtDuration(g.y,g.m),date:fmtDate(minDate)}),nearBoundary());
    if(nearBoundary()) return crit("warn","critAge",under+" "+esc(t("ageNearBoundary")));
    return crit("fail","critAge",under);
  }
  if(cutoff>maxDate){
    var g2=diffYMD(maxDate,cutoff);
    if(relaxedMaxY && cutoff<=addYearsMonths(inp.dob,relaxedMaxY,0))
      return crit("warn","critAge",esc(base)+gapSpan(t("ageOver",{gap:fmtDuration(g2.y,g2.m)}),true)+" "+esc(t("ageRelaxedArmy")));
    var over=esc(base)+gapSpan(t("ageOver",{gap:fmtDuration(g2.y,g2.m)}),nearBoundary());
    if(nearBoundary()) return crit("warn","critAge",over+" "+esc(t("ageNearBoundary")));
    return crit("fail","critAge",over);
  }
  if(nearBoundary())
    return crit("warn","critAge",esc(base)+" "+esc(t("ageNearBoundary")));
  return crit("pass","critAge",esc(base));
}
function citizenCrit(inp){
  if(!inp.citizen) return crit("fail","critCitizen",esc(t("citizenFail")));
  if(inp.marital!=="unmarried") return crit("fail","critCitizen",esc(t("marriedFail")));
  return crit("pass","critCitizen",esc(t("citizenOk")));
}
function gpaBase(inp,reqKey){
  if(inp.hscPending)
    return t("gpaPending",{ssc:inp.ssc.toFixed(2),req:t(reqKey)});
  return t("gpaLine",{ssc:inp.ssc.toFixed(2),hsc:inp.hsc.toFixed(2),req:t(reqKey)});
}
function gpaShorts(inp,eachMin,combinedMin){
  var out=[];
  if(inp.ssc<eachMin) out.push(t("gpaEachShort",{exam:"SSC",gap:num(eachMin-inp.ssc)}));
  if(!inp.hscPending && inp.hsc<eachMin) out.push(t("gpaEachShort",{exam:"HSC",gap:num(eachMin-inp.hsc)}));
  if(combinedMin && !inp.hscPending && inp.ssc+inp.hsc<combinedMin)
    out.push(t("gpaCombinedShort",{gap:num(combinedMin-inp.ssc-inp.hsc),have:num(inp.ssc+inp.hsc),need:num(combinedMin)}));
  return out;
}
function armyEducation(inp){
  if(inp.curriculum==="english")
    return crit("warn","critEducation",esc(t("englishEdu",{rule:t("armyEnglishRule")})));
  var base=esc(gpaBase(inp,"armyGpaReq"));
  var standard = inp.ssc>=4.5 && (inp.hscPending || inp.hsc>=4.5);
  if(standard && !inp.hscPending) return crit("pass","critEducation",base);
  if(standard && inp.hscPending) return crit("warn","critEducation",base);
  var relaxed = inp.ssc>=4.0 && (inp.hscPending || (inp.hsc>=4.0 && inp.ssc+inp.hsc>=8.5));
  if(relaxed) return crit("warn","critEducation",base+gapSpan(t("armyRelaxed"),true));
  var shorts=gpaShorts(inp,4.5,null).map(function(s){return gapSpan(s);}).join("");
  return crit("fail","critEducation",base+shorts);
}
function navyEducation(inp){
  if(inp.curriculum==="english")
    return crit("warn","critEducation",esc(t("englishEdu",{rule:t("navyEnglishRule")})));
  var base=esc(gpaBase(inp,"navyGpaReq"));
  var problems=[];
  if(inp.group!=="science") problems.push(t("navyGroupFail"));
  else if(inp.physMath!=="yes") problems.push(t("navySubjectFail"));
  problems=problems.concat(gpaShorts(inp,4.0,8.5));
  if(problems.length)
    return crit("fail","critEducation",base+problems.map(function(s){return gapSpan(s);}).join(""));
  if(inp.hscPending) return crit("warn","critEducation",base);
  return crit("pass","critEducation",base);
}
function afBranches(inp){
  var male=inp.gender==="male";
  var defs=[
    {name:"GD(P) / GD(N)",type:"gd",height:male?64:63},
    {name:"Logistics / ATC / ADWC / Meteorology",type:"tech",height:male?64:62},
    {name:"Admin",type:"admin",height:male?64:62}
  ];
  return defs.map(function(b){
    var edu="pass", eduProblems=[];
    if(inp.curriculum==="english"){ edu="warn"; }
    else{
      if(b.type!=="admin"){
        if(inp.group!=="science"){ edu="fail"; eduProblems.push(t("afScienceNeeded")); }
        else if(inp.physMath!=="yes"){ edu="fail"; eduProblems.push(t("navySubjectFail")); }
        else if(inp.gradeA==="no"){ edu="fail"; eduProblems.push(t("afGradeAFail")); }
        else if(inp.gradeA==="unsure"){ edu="warn"; eduProblems.push(t("afGradeAUnsure")); }
      }
      var shorts=gpaShorts(inp,4.5,null);
      if(shorts.length){ edu="fail"; eduProblems=eduProblems.concat(shorts); }
      else if(inp.hscPending && edu==="pass") edu="warn";
    }
    var heightOk=inp.heightInches>=b.height-0.001;
    var eyes="pass";
    if(inp.glasses) eyes = b.type==="gd" ? "fail" : "warn";
    var overall = (edu==="fail"||!heightOk||eyes==="fail") ? "fail"
      : (edu==="warn"||eyes==="warn") ? "warn" : "pass";
    return {name:b.name,type:b.type,height:b.height,edu:edu,eduProblems:eduProblems,
            heightOk:heightOk,eyes:eyes,overall:overall};
  });
}
function afEducation(inp,branches){
  if(inp.curriculum==="english")
    return crit("warn","critEducation",esc(t("englishEdu",{rule:t("afEnglishRule")})));
  var base=esc(gpaBase(inp,"afEduReq"));
  var fit=branches.filter(function(b){return b.edu==="pass";});
  if(fit.length)
    return crit("pass","critEducation",base+" "+esc(t("afBranchFit",{branches:fit.map(function(b){return b.name;}).join(", ")})));
  var possible=branches.filter(function(b){return b.edu==="warn";});
  var problems=[];
  branches.forEach(function(b){ b.eduProblems.forEach(function(p){ if(problems.indexOf(p)<0) problems.push(p); }); });
  if(possible.length)
    return crit("warn","critEducation",base+problems.map(function(s){return gapSpan(s,true);}).join(""));
  return crit("fail","critEducation",base+problems.map(function(s){return gapSpan(s);}).join(""));
}
function heightCrit(inp,minInches,extraNote){
  var base=t("heightLine",{have:fmtHeight(inp.heightInches),need:fmtHeight(minInches)});
  if(extraNote) base+=" "+extraNote;
  if(inp.heightInches>=minInches-0.001) return crit("pass","critHeight",esc(base));
  var gapIn=minInches-inp.heightInches;
  var gapText=num(gapIn,1)+"\" ("+num(gapIn*2.54,1)+" cm)";
  return crit("fail","critHeight",esc(base)+gapSpan(t("heightShort",{gap:gapText})));
}
function weightCrit(inp,minKg){
  var base=t("weightLine",{have:num(inp.weight,1),need:minKg});
  if(inp.weight>=minKg) return crit("pass","critWeight",esc(base));
  return crit("fail","critWeight",esc(base)+gapSpan(t("weightShort",{gap:num(minKg-inp.weight,1)})));
}
function chestCrit(inp,needNormal,needExpanded){
  var base=t("chestLine",{normal:num(inp.chestNormal,1),expanded:num(inp.chestExpanded,1),
                           needNormal:needNormal,needExpanded:needExpanded});
  var problems=[];
  if(inp.chestNormal<needNormal) problems.push(t("chestNormalShort",{gap:num(needNormal-inp.chestNormal,1)}));
  if(inp.chestExpanded<needExpanded) problems.push(t("chestExpandedShort",{gap:num(needExpanded-inp.chestExpanded,1)}));
  var expansion=inp.chestExpanded-inp.chestNormal;
  if(expansion<2-0.001) problems.push(t("chestExpansionShort",{gap:num(expansion,1)}));
  if(problems.length)
    return crit("fail","critChest",esc(base)+problems.map(function(s){return gapSpan(s);}).join(""));
  return crit("pass","critChest",esc(base));
}
function eyesCrit(inp,forceId){
  if(!inp.glasses) return crit("pass","critEyes",esc(t("eyesOk")));
  if(inp.eyesight==="worse") return crit("warn","critEyes",esc(t("eyesWorse")));
  var key=forceId==="army"?"eyesGlassesArmy":forceId==="navy"?"eyesGlassesNavy":"eyesGlassesAF";
  return crit("warn","critEyes",esc(t(key)));
}
function historyCrit(inp,forceId){
  var navy=forceId==="navy";
  if(inp.issbPrev>=2)
    return crit(navy?"fail":"warn","critHistory",esc(t(navy?"historyTwiceNavy":"historyTwiceOther")));
  if(inp.dismissed)
    return crit(navy?"fail":"warn","critHistory",esc(t(navy?"historyDismissedNavy":"historyDismissedOther")));
  if(inp.issbPrev===1) return crit("pass","critHistory",esc(t("historyOnce")));
  return crit("pass","critHistory",esc(t("historyOk")));
}
function evaluate(inp){
  var male=inp.gender==="male";
  return FORCES.map(function(force){
    var list=[], branchNote=null;
    if(force.id==="army"){
      list.push(inp.serving?ageCrit(inp,force,18,0,23,null,true):ageCrit(inp,force,16,6,21,23,true));
      list.push(citizenCrit(inp));
      list.push(armyEducation(inp));
      list.push(heightCrit(inp,male?64:61));
      list.push(weightCrit(inp,male?54:46));
      list.push(chestCrit(inp,male?30:28,male?32:30));
      list.push(eyesCrit(inp,"army"));
      list.push(historyCrit(inp,"army"));
    }else if(force.id==="navy"){
      list.push(inp.serving?ageCrit(inp,force,18,0,23,null):ageCrit(inp,force,16,6,21,null));
      list.push(citizenCrit(inp));
      list.push(navyEducation(inp));
      list.push(heightCrit(inp,male?64:61));
      list.push(weightCrit(inp,male?50:46));
      list.push(chestCrit(inp,male?30:28,male?32:30));
      list.push(eyesCrit(inp,"navy"));
      list.push(historyCrit(inp,"navy"));
    }else{
      var branches=afBranches(inp);
      list.push(ageCrit(inp,force,16,6,22,null));
      list.push(citizenCrit(inp));
      list.push(afEducation(inp,branches));
      var possible=branches.filter(function(b){return b.edu!=="fail";});
      var pool=possible.length?possible:branches;
      var minH=Math.min.apply(null,pool.map(function(b){return b.height;}));
      var note=male?null:t("afHeightNote",{gd:fmtHeight(63),other:fmtHeight(62)});
      list.push(heightCrit(inp,minH,note));
      list.push(crit("info","critWeight",esc(t("afWeight",{have:num(inp.weight,1)}))));
      list.push(chestCrit(inp,male?32:28,male?34:30));
      list.push(eyesCrit(inp,"af"));
      list.push(historyCrit(inp,"af"));
      var fit=branches.filter(function(b){return b.overall==="pass";});
      var maybe=branches.filter(function(b){return b.overall==="warn";});
      if(fit.length) branchNote=t("afBranchFit",{branches:fit.map(function(b){return b.name;}).join(", ")});
      else if(maybe.length) branchNote=t("afBranchPossible",{branches:maybe.map(function(b){return b.name;}).join(", ")});
      else branchNote=t("afNoBranch");
    }
    var verdict=list.some(function(c){return c.status==="fail";})?"not"
      :list.some(function(c){return c.status==="warn";})?"verify":"eligible";
    return {force:force,criteria:list,verdict:verdict,branchNote:branchNote};
  });
}

/* ================= rendering results ================= */
var STATUS_ICON={
  pass:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m4.5 12.5 5 5L19.5 7" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  fail:'<svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
  warn:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 4v10" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="12" cy="19" r="1.8" fill="currentColor"/></svg>',
  info:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="6" r="1.9" fill="currentColor"/><path d="M12 10.5V19" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>'
};
function verdictText(v){ return v==="eligible"?t("verdictEligible"):v==="not"?t("verdictNot"):t("verdictVerify"); }
function renderResults(results){
  var e=results.filter(function(r){return r.verdict==="eligible";}).length;
  var v=results.filter(function(r){return r.verdict==="verify";}).length;
  var x=results.filter(function(r){return r.verdict==="not";}).length;
  $("summaryTitle").textContent = e>0 ? t("summaryEligible",{n:e}) : t("summaryNone");
  $("summarySub").textContent = t("summarySub",{e:e,v:v,x:x});
  if(lastInput){
    $("inputSummary").textContent = t("inputSummary",{
      dob:fmtDate(lastInput.dob),
      ssc:lastInput.curriculum==="english"?"O/A Level":lastInput.ssc.toFixed(2),
      hsc:lastInput.curriculum==="english"?"O/A Level":(lastInput.hscPending?t("hscPendingShort"):lastInput.hsc.toFixed(2)),
      height:fmtHeight(lastInput.heightInches),
      weight:num(lastInput.weight,1),
      chest:num(lastInput.chestNormal,1)+'\" / '+num(lastInput.chestExpanded,1)+'\"'
    });
  }
  $("resultGrid").innerHTML = results.map(function(r){
    var f=r.force, b=badgeFor(f);
    var items=r.criteria.map(function(c){
      return '<li><span class="status-ic st-'+c.status+'" role="img" aria-label="'
        +esc(t(c.status==="pass"?"stPass":c.status==="fail"?"stFail":c.status==="info"?"stInfo":"stWarn"))+'">'
        +STATUS_ICON[c.status]+'</span>'
        +'<span><span class="crit-label">'+esc(c.label)+'</span><br />'
        +'<span class="crit-detail">'+c.detail+'</span></span></li>';
    }).join("");
    var adviceKey=r.verdict==="eligible"?"adviceEligible":r.verdict==="not"?"adviceNot":"adviceVerify";
    return '<article class="result-card force-'+f.id+'">'
      +'<div class="result-head"><h3 class="force-name">'+f.name+'</h3>'
      +'<span class="force-course">'+esc(t(f.courseKey))+'</span>'
      +'<span class="badge '+b.cls+'">'+esc(b.text)+'</span></div>'
      +'<p class="deadline-line">'+esc(deadlineLine(f))+'</p>'
      +(f.id==="army"?'<p class="assumed-note">'+esc(t("armyAssumed",{date:fmtDate(f.cutoff)}))+'</p>':"")
      +'<div class="verdict verdict-'+r.verdict+'">'+STATUS_ICON[r.verdict==="eligible"?"pass":r.verdict==="not"?"fail":"warn"]+esc(verdictText(r.verdict))+'</div>'
      +'<p class="advice">'+esc(t(adviceKey))+'</p>'
      +(r.branchNote?'<p class="branch-note">'+esc(r.branchNote)+'</p>':"")
      +'<ul class="checklist">'+items+'</ul>'
      +'<a class="btn btn-ghost apply-btn" href="'+f.portal+'" target="_blank" rel="noopener">'
      +esc(f.id==="army"?t("applyNext"):t("applyBtn"))+' · '+esc(f.portal.replace("https://",""))+'</a>'
      +'</article>';
  }).join("");
  $("results").classList.add("show");
  $("staleNote").classList.remove("show");
}
function focusFirstInvalid(){
  var el=document.querySelector('[aria-invalid="true"]');
  if(!el){ var seg=document.querySelector(".seg.invalid input"); el=seg; }
  if(el) setTimeout(function(){ el.focus({preventScroll:true}); el.scrollIntoView({behavior:"smooth",block:"center"}); },60);
}
function runCheck(scroll){
  firstErrorMsg="";
  for(var s=1;s<=3;s++){
    if(!validateStep(s)){
      goStep(s);
      var err=$("formError"); err.textContent=firstErrorMsg||t("errAll"); err.classList.add("show");
      focusFirstInvalid();
      return false;
    }
  }
  lastInput=readInput();
  lastResults=evaluate(lastInput);
  renderResults(lastResults);
  if(scroll!==false){
    $("results").scrollIntoView({behavior:"smooth",block:"start"});
    setTimeout(function(){ $("summaryTitle").focus({preventScroll:true}); },450);
  }
  return true;
}
function resultText(){
  if(!lastResults) return "";
  var lines=[t("copyHeader"),""];
  lastResults.forEach(function(r){
    lines.push(t("copyLine",{force:r.force.name,course:t(r.force.courseKey),verdict:verdictText(r.verdict)}));
    if(r.branchNote) lines.push("  "+r.branchNote);
    r.criteria.forEach(function(c){
      var mark=c.status==="pass"?"✓":c.status==="fail"?"✕":c.status==="info"?"i":"!";
      var plain=c.detail.replace(/<[^>]+>/g,"");
      lines.push("  "+mark+" "+c.label+": "+plain);
    });
    lines.push("  "+r.force.portal);
    lines.push("");
  });
  lines.push(t("copyFooter"));
  return lines.join("\n");
}
var toastTimer=null;
function toast(msg){
  var el=$("toast"); el.textContent=msg; el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer=setTimeout(function(){ el.classList.remove("show"); },2600);
}

/* ================= language ================= */
function applyLanguage(lang){
  LANG=lang;
  try{ localStorage.setItem("cadetcheck-lang",lang); }catch(e){}
  document.documentElement.lang=lang;
  document.querySelectorAll("[data-i18n]").forEach(function(el){
    el.textContent=t(el.getAttribute("data-i18n"));
  });
  $("langBn").setAttribute("aria-pressed",lang==="bn"?"true":"false");
  $("langEn").setAttribute("aria-pressed",lang==="en"?"true":"false");
  renderForceCards();
  renderCompare();
  if(lastInput && $("results").classList.contains("show")){
    lastResults=evaluate(lastInput);
    var stale=$("staleNote").classList.contains("show");
    renderResults(lastResults);
    if(stale) $("staleNote").classList.add("show");
  }
}
$("langBn").addEventListener("click",function(){ applyLanguage("bn"); });
$("langEn").addEventListener("click",function(){ applyLanguage("en"); });

/* ================= wiring ================= */
$("checkForm").addEventListener("change",function(){
  syncConditionals();
  if(lastResults) $("staleNote").classList.add("show");
});
$("checkForm").addEventListener("input",function(){
  if(lastResults) $("staleNote").classList.add("show");
});
$("nextBtn").addEventListener("click",function(){
  firstErrorMsg="";
  if(validateStep(currentStep)) goStep(Math.min(3,currentStep+1),true);
  else{
    var err=$("formError"); err.textContent=firstErrorMsg||t("errStep"); err.classList.add("show");
    focusFirstInvalid();
  }
});
$("backBtn").addEventListener("click",function(){ goStep(Math.max(1,currentStep-1),true); });
document.querySelectorAll("[data-step-btn]").forEach(function(b){
  b.addEventListener("click",function(){
    var target=Number(b.getAttribute("data-step-btn"));
    if(target<=currentStep){ goStep(target,true); return; }
    firstErrorMsg="";
    for(var s=currentStep;s<target;s++){
      if(!validateStep(s)){
        goStep(s);
        var err=$("formError"); err.textContent=firstErrorMsg||t("errStep"); err.classList.add("show");
        return;
      }
    }
    goStep(target,true);
  });
});
$("checkForm").addEventListener("submit",function(ev){ ev.preventDefault(); runCheck(true); });
$("stickyCheck").addEventListener("click",function(){ runCheck(true); });
$("editBtn").addEventListener("click",function(){
  $("checker").scrollIntoView({behavior:"smooth",block:"start"});
});
$("unitFt").addEventListener("click",function(){
  if(heightUnit==="ft") return;
  var cm=numVal("heightCm");
  heightUnit="ft";
  if(cm){ var total=cm/2.54; $("heightFt").value=Math.floor(total/12); $("heightIn").value=num(total%12,1); }
  syncConditionals();
});
$("unitCm").addEventListener("click",function(){
  if(heightUnit==="cm") return;
  var ft=numVal("heightFt"), inch=numVal("heightIn");
  heightUnit="cm";
  if(ft!==null&&inch!==null) $("heightCm").value=num((ft*12+inch)*2.54,1);
  syncConditionals();
});
function fillSample(){
  $("dob").value="2008-03-15";
  setRadio("gender","male");
  $("marital").value="unmarried";
  setRadio("citizen","yes");
  setRadio("serving","no");
  setRadio("curriculum","national");
  $("sscGpa").value="5.00";
  $("hscStatus").value="passed";
  $("hscGpa").value="4.83";
  $("group").value="science";
  setRadio("physMath","yes");
  setRadio("gradeA","yes");
  heightUnit="ft";
  $("heightFt").value="5"; $("heightIn").value="8";
  $("weight").value="62";
  $("chestNormal").value="32"; $("chestExpanded").value="34";
  setRadio("glasses","no");
  $("eyesight").value="";
  $("issbPrev").value="0";
  setRadio("dismissed","no");
  syncConditionals();
  goStep(3);
}
$("sampleBtn").addEventListener("click",function(){ fillSample(); runCheck(true); });
$("resetBtn").addEventListener("click",function(){
  $("checkForm").reset();
  setRadio("curriculum","national");
  heightUnit="ft";
  lastResults=null; lastInput=null;
  $("results").classList.remove("show");
  document.querySelectorAll("[aria-invalid]").forEach(function(el){ el.setAttribute("aria-invalid","false"); });
  document.querySelectorAll(".seg.invalid").forEach(function(el){ el.classList.remove("invalid"); });
  syncConditionals();
  goStep(1);
  $("checker").scrollIntoView({behavior:"smooth",block:"start"});
});
$("copyBtn").addEventListener("click",function(){
  var text=resultText();
  function fallback(){
    var ta=document.createElement("textarea");
    ta.value=text; ta.style.position="fixed"; ta.style.opacity="0";
    document.body.appendChild(ta); ta.select();
    var ok=false;
    try{ ok=document.execCommand("copy"); }catch(e){ ok=false; }
    document.body.removeChild(ta);
    toast(ok?t("copied"):t("copyFailed"));
  }
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(function(){ toast(t("copied")); },fallback);
  }else fallback();
});
$("downloadBtn").addEventListener("click",function(){
  var blob=new Blob([resultText()],{type:"text/plain;charset=utf-8"});
  var url=URL.createObjectURL(blob);
  var a=document.createElement("a");
  a.href=url; a.download="cadetcheck-bd-result.txt";
  document.body.appendChild(a); a.click();
  document.body.removeChild(a);
  setTimeout(function(){ URL.revokeObjectURL(url); },1000);
});

/* sticky mobile action: only when neither the form nor the result is on
   screen, so it never duplicates the button already in front of the user */
(function(){
  var bar=document.querySelector(".sticky-bar");
  if(!bar || !("IntersectionObserver" in window)) return;
  var visible={checker:false,results:false};
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(en){ visible[en.target.id]=en.isIntersecting; });
    bar.classList.toggle("bar-hidden",visible.checker||visible.results);
  },{threshold:0.12});
  io.observe($("checker")); io.observe($("results"));
})();

/* init */
syncConditionals();
goStep(1);
var savedLang="bn";
try{ savedLang=localStorage.getItem("cadetcheck-lang")==="en"?"en":"bn"; }catch(e){}
applyLanguage(savedLang);
"use strict";
/* Calm premium depth: ONLY the hero notice board leans, on ONE axis
   (rotateY, max 1.8deg), damped with requestAnimationFrame lerp so it
   never jitters. Everything else is still. Fine-pointer desktop only;
   touch and reduced-motion get no tilt at all. */
(function(){
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)");

  /* masthead shadow on scroll — the only scroll-driven change */
  var nav = document.querySelector(".nav");
  var ticking = false;
  function onScroll(){
    if(ticking) return; ticking = true;
    requestAnimationFrame(function(){
      ticking = false;
      if(nav) nav.classList.toggle("scrolled", window.scrollY > 8);
    });
  }
  window.addEventListener("scroll", onScroll, {passive:true});
  onScroll();

  if(reduced.matches) return;

  /* scroll reveals — once only, short and calm, never replay */
  if("IntersectionObserver" in window){
    document.documentElement.classList.add("js-reveal");
    var targets = document.querySelectorAll(
      "#checker .sec-head, #compare .sec-head, #compare .table-wrap, #sources .sec-head, .trust-card, footer");
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, {threshold:0.08, rootMargin:"0px 0px -4% 0px"});
    targets.forEach(function(el){
      el.classList.add("reveal");
      if(el.classList.contains("trust-card")){
        var idx = Array.prototype.indexOf.call(el.parentNode.children, el);
        el.style.setProperty("--d", (idx * 0.07) + "s");
      }
      io.observe(el);
    });
    setTimeout(function(){
      targets.forEach(function(el){ el.classList.add("in"); });
    }, 4000);
  }

  if(!fine.matches) return;

  /* one-axis damped lean for the notice board only */
  var notice = document.querySelector(".notice");
  if(!notice) return;
  var MAX = 1.8;          /* degrees — gentle left-right lean */
  var DEAD = 0.08;        /* deadzone around centre: perfectly straight */
  var target = 0, current = 0, raf = 0, lastT = 0;

  function frame(t){
    raf = 0;
    var dt = lastT ? Math.min(50, t - lastT) : 16;
    lastT = t;
    var k = 1 - Math.exp(-dt / 110);       /* smooth damping, frame-rate independent */
    current += (target - current) * k;
    if(Math.abs(target - current) < 0.005){
      current = target;
      notice.style.setProperty("--ry", current.toFixed(3) + "deg");
      lastT = 0;
      if(current === 0) notice.classList.remove("tilting");
      return;                              /* settled: stop the loop, sit straight */
    }
    notice.style.setProperty("--ry", current.toFixed(3) + "deg");
    raf = requestAnimationFrame(frame);
  }
  function kick(){
    if(!raf){ lastT = 0; raf = requestAnimationFrame(frame); }
  }
  function setTarget(v){
    if(v === target) return;
    target = v;
    if(target !== 0) notice.classList.add("tilting");
    kick();
  }
  document.addEventListener("pointermove", function(ev){
    if(ev.pointerType && ev.pointerType !== "mouse" && ev.pointerType !== "pen") return;
    var over = ev.target && ev.target.closest && ev.target.closest(".notice") === notice;
    if(!over){ setTarget(0); return; }
    var r = notice.getBoundingClientRect();
    if(!r.width){ setTarget(0); return; }
    var x = (ev.clientX - r.left) / r.width - 0.5;   /* -0.5 .. 0.5 */
    var ax = Math.abs(x);
    if(ax < DEAD){ setTarget(0); return; }
    var scaled = (ax - DEAD) / (0.5 - DEAD);          /* 0 at deadzone edge, 1 at card edge */
    setTarget(Math.sign(x) * Math.min(1, scaled) * MAX);
  }, {passive:true});
  document.addEventListener("pointerleave", function(){ setTarget(0); });
  window.addEventListener("blur", function(){ setTarget(0); });
})();
