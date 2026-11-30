const form = document.getElementById('generator-form');
const topicInput = document.getElementById('topic');
const categoryInput = document.getElementById('category');
const styleInput = document.getElementById('style');
const emptyState = document.getElementById('empty-state');
const results = document.getElementById('results');
const captionsElement = document.getElementById('captions');
const hashtagsElement = document.getElementById('hashtags');
const statusElement = document.getElementById('status');
let generation = 0;
let previousKey = '';

// Each complete sentence stands on its own, so topics can be phrases or sentences
// in either language without requiring unreliable automatic translation.
const templates = {
  en: {
    Funny: ['A plot twist I did not see coming. 😂', 'Well, that escalated quickly. 😅', 'This seemed like a great idea at the time.', 'I have questions. Mostly for myself. 😂', 'Not me making this my whole personality.', 'The plan was simple. Reality had other ideas.', 'Please enjoy this extremely serious moment. 😎', 'Somebody had to try it, and apparently that somebody was me.', 'A little chaos makes a better story. ✨', 'If you need me, I’ll be laughing at this again.', 'My expectations and reality are no longer speaking.', 'This is your sign to laugh along with me. 😂', 'I came, I saw, I made it slightly awkward.', 'Turns out the bloopers were the main event.', 'A perfectly normal day, obviously. 😅', 'I would explain, but the video says it all.', 'Adding this to my list of questionable ideas.', 'The camera caught more than I planned.', 'Proof that the best moments are rarely scripted.', 'I regret nothing. Ask me again tomorrow.'],
    Inspirational: ['Every small step deserves to be celebrated. ✨', 'Keep showing up for the moments that matter.', 'There is beauty in starting where you are. 🌱', 'A little progress is still progress.', 'Let this be your reminder to keep going.', 'Growth happens one moment at a time.', 'Make room for the things that make you feel alive. 💫', 'The journey is worth noticing, too.', 'Today is another chance to begin.', 'Here’s to becoming, learning, and trying again. 🤍', 'The smallest moments can inspire the biggest changes.', 'Trust yourself enough to take the next step.', 'There is no perfect pace; keep moving in yours.', 'Celebrate how far you have come.', 'Some beginnings are quieter than others. 🌱', 'A little courage can take you a long way.', 'Keep making space for what matters to you.', 'Let curiosity lead the way.', 'One moment can be the start of something new.', 'You are allowed to grow at your own pace.'],
    Professional: ['A closer look at the details that matter.', 'Sharing a thoughtful perspective on today’s topic.', 'A glimpse behind the process.', 'The small details can make a meaningful difference.', 'A practical perspective worth sharing.', 'Here’s a closer look at the work behind the moment.', 'An opportunity to learn, reflect, and improve.', 'A fresh perspective, one step at a time.', 'Exploring the process with intention.', 'Sharing the ideas behind the result.', 'Thoughtful work starts with curiosity.', 'A brief look at what goes into the process.', 'The story behind the details.', 'A moment to reflect on what works.', 'Ideas become meaningful through action.', 'Taking a closer look at the journey.', 'A considered approach to the work at hand.', 'A new perspective on the everyday.', 'Making space for learning and improvement.', 'The process is as valuable as the outcome.'],
    Short: ['A moment worth sharing. ✨', 'Just this. 🤍', 'The little things.', 'On repeat. 🔁', 'A closer look.', 'Today’s highlight. ✨', 'One for the memories.', 'More of this, please.', 'A little moment of joy.', 'Here for it. 💫', 'Keep this moment.', 'A new perspective.', 'Worth a second look.', 'This is the mood.', 'A favorite moment. 🤍', 'The simple things.', 'A little glimpse.', 'Let’s take a moment.', 'Right here, right now.', 'One to remember.'],
    Creative: ['A little glimpse into a story still unfolding. ✨', 'Collecting moments like they are little pieces of magic.', 'If this moment had a soundtrack, what would it be? 🎶', 'A scene I wish I could step into again.', 'Some stories are best told one frame at a time. 🎬', 'A little color for your day. 🌈', 'Keeping this moment in my pocket for later.', 'The kind of moment that deserves its own chapter.', 'Consider this a postcard from today. 💌', 'Finding a little magic in the details.', 'A story told in seconds, remembered for longer.', 'This moment felt like a scene from a movie.', 'A small frame with a big feeling.', 'Let the moment speak for itself. ✨', 'A little inspiration, straight from today.', 'Some moments ask to be replayed.', 'A new page in an unfinished story.', 'Turning a passing moment into a memory.', 'A different angle on a familiar feeling.', 'Here’s to the stories hiding in plain sight.']
  },
  ne: {
    Funny: ['यो त सोचेभन्दा धेरै रमाइलो भयो! 😂', 'योजना एउटा थियो, भयो अर्कै। 😅', 'त्यतिबेला त यो राम्रो विचार नै लागेको थियो!', 'अब हाँस्ने कि फेरि प्रयास गर्ने? 😂', 'यस्तो पनि हुन्छ भनेर कसले सोचेको थियो र?', 'गम्भीर हुन खोजेको, तर सकिएन।', 'यो पल सम्झेर अझै हाँसो उठ्छ। 😄', 'सबै कुरा योजनाअनुसार कहाँ हुन्छ र!', 'क्यामेराले सबै कुरा देखाइहाल्यो।', 'अलिकति गडबडी, धेरै रमाइलो। ✨', 'यो भिडियोको पछाडि पनि एउटा कथा छ। 😂', 'सोचेको र भएको बीचको फरक हेर्नुहोस्।', 'आजको हाँसो यहीँबाट सुरु भयो।', 'यति रमाइलो होला भनेर सोचेको थिइनँ।', 'कहिलेकाहीँ गल्ती नै सम्झना बन्छ। 😅', 'यसको व्याख्या भिडियोले नै गर्छ।', 'फेरि हेर्दा पनि हाँसो रोकिएन।', 'सामान्य दिन बनाउने योजना यतिमै सकियो।', 'यो पल छुटाउनै सकिनँ। 😂', 'अर्को पटक अझ राम्रो होला, सायद!'],
    Inspirational: ['हरेक सानो कदम पनि महत्त्वपूर्ण हुन्छ। ✨', 'आफ्नै गतिमा अघि बढिरहनुहोस्। 🌱', 'आज फेरि सुरु गर्ने अर्को अवसर हो।', 'प्रगति सानो भए पनि त्यसलाई मनाउनुहोस्।', 'आफ्नो यात्रामा विश्वास राख्नुहोस्। 💫', 'जहाँ हुनुहुन्छ, त्यहीँबाट सुरु गर्नुहोस्।', 'हरेक दिन केही नयाँ सिक्ने मौका हो।', 'आफूलाई महत्त्वपूर्ण लाग्ने कुराका लागि समय निकाल्नुहोस्।', 'यात्राका साना पलहरू पनि सुन्दर हुन्छन्।', 'अगाडि बढ्ने साहसलाई सलाम। 🤍', 'बिस्तारै अघि बढ्नु पनि अघि बढ्नु नै हो।', 'आफू कति टाढा आइपुग्नुभयो, सम्झनुहोस्।', 'नयाँ सुरुवातका लागि आज राम्रो दिन हो।', 'जिज्ञासालाई आफ्नो बाटो देखाउन दिनुहोस्।', 'आफ्नो प्रयासको कदर गर्न नबिर्सनुहोस्।', 'साना परिवर्तनले पनि ठूलो अर्थ राख्छन्। 🌱', 'सपना देख्नुहोस् र पहिलो कदम चाल्नुहोस्।', 'आफ्नो लागि केही राम्रो गर्ने समय निकाल्नुहोस्।', 'हरेक अनुभवले केही न केही सिकाउँछ।', 'आशा र मेहनतसँगै अघि बढौँ।'],
    Professional: ['महत्त्वपूर्ण विवरणहरूलाई नजिकबाट हेरौँ।', 'आजको विषयमा एउटा विचारशील दृष्टिकोण।', 'यस प्रक्रियाको सानो झलक।', 'साना विवरणले पनि ठूलो फरक पार्न सक्छन्।', 'सिकाइ र सुधारतर्फको अर्को कदम।', 'नतिजा पछाडिको प्रक्रियालाई नियालौँ।', 'आजको अनुभवबाट केही विचार साझा गर्दै।', 'हरेक कामको पछाडि एउटा प्रक्रिया हुन्छ।', 'नयाँ दृष्टिकोणबाट हेर्ने एउटा प्रयास।', 'विचारलाई व्यवहारमा उतार्दाको झलक।', 'राम्रो काम जिज्ञासाबाट सुरु हुन्छ।', 'प्रक्रिया बुझ्ने एउटा अवसर।', 'यात्राका महत्त्वपूर्ण पक्षहरू साझा गर्दै।', 'यस विषयमा थप बुझ्ने प्रयास।', 'अनुभवबाट सिक्दै अघि बढौँ।', 'परिणामसँगै प्रक्रियाको पनि कदर गरौँ।', 'ध्यान दिनुपर्ने केही महत्त्वपूर्ण पक्ष।', 'सुधारका लागि सानो सुरुवात।', 'काम पछाडिको सोच र प्रयास।', 'आजको कामबाट सिकेका केही कुरा।'],
    Short: ['एक सुन्दर पल। ✨', 'आजको झलक। 🤍', 'साना खुसीहरू।', 'फेरि हेर्न मन लाग्ने पल। 🔁', 'यही पल।', 'आजको सम्झना। ✨', 'मनमा रहने क्षण।', 'अझ यस्तै पलहरू।', 'सानो खुसी।', 'आजको अनुभूति। 💫', 'एक नयाँ दृष्टि।', 'सम्झन लायक पल।', 'साधारण तर सुन्दर।', 'मन परेको क्षण। 🤍', 'एकछिन रोकिएर हेरौँ।', 'यहीँ, अहिल्यै।', 'एक सानो झलक।', 'आजको कथा।', 'मन छुने पल।', 'सम्झनामा रहनेछ।'],
    Creative: ['एउटा सानो पल, एउटा ठूलो कथा। ✨', 'आजको दिनबाट सम्झनामा राख्ने एउटा झलक।', 'यो पलको आफ्नै एउटा धुन भएको भए कस्तो हुन्थ्यो होला? 🎶', 'फेरि बाँच्न मन लाग्ने एउटा क्षण।', 'केही कथाहरू दृश्यले नै भन्छन्। 🎬', 'आजको दिनमा अलिकति रङ थप्दै। 🌈', 'सम्झनामा सँगालेर राख्ने एउटा पल।', 'यो क्षण आफ्नै एउटा अध्यायजस्तै लाग्यो।', 'आजको दिनबाट तपाईंका लागि एउटा झलक। 💌', 'साना विवरणमा पनि जादू भेटिन्छ।', 'केही सेकेन्डमा अटाएको एउटा कथा।', 'फिल्मको दृश्यजस्तै लागेको पल।', 'सानो दृश्य, गहिरो अनुभूति।', 'यो पललाई आफैँ बोल्न दिऔँ। ✨', 'आजबाट सानो प्रेरणा।', 'केही पलहरू फेरि हेर्नकै लागि हुन्छन्।', 'अधुरो कथाको नयाँ पाना।', 'बितिरहेको पललाई सम्झनामा बदल्दै।', 'परिचित कुरालाई नयाँ नजरले हेर्दै।', 'आँखैअगाडि लुकेका कथाहरूको खोजीमा।']
  }
};
const categoryTags = {
  Nature: ['Nature', 'NatureLovers', 'Outdoors', 'NaturePhotography', 'ExploreNature', 'NatureMoments', 'WildPlaces', 'EarthFocus', 'NatureVideo'],
  Travel: ['Travel', 'TravelDiary', 'Explore', 'TravelMoments', 'TravelVideo', 'TravelInspiration', 'PlacesToExplore', 'TravelStories', 'Wanderlust'],
  Love: ['Love', 'LoveAndConnection', 'LoveStory', 'Together', 'LoveAndCare', 'SpecialMoments', 'MeaningfulMoments', 'LoveInTheLittleThings', 'CherishedMoments'],
  Motivation: ['Motivation', 'DailyMotivation', 'GrowthMindset', 'KeepGoing', 'PersonalGrowth', 'Inspiration', 'Mindset', 'PositiveMindset', 'MotivationalContent'],
  Lifestyle: ['Lifestyle', 'EverydayMoments', 'DailyLife', 'LifestyleCreator', 'LifeLately', 'SimpleMoments', 'LifestyleVideo', 'EverydayLife', 'LifeInFrames'],
  Business: ['Business', 'Entrepreneurship', 'BusinessTips', 'SmallBusiness', 'BusinessJourney', 'BusinessIdeas', 'EntrepreneurLife', 'BusinessOwner', 'BehindTheBusiness'],
  Fitness: ['Fitness', 'FitnessJourney', 'Workout', 'HealthyHabits', 'FitnessMotivation', 'Training', 'Movement', 'FitnessGoals', 'ActiveLifestyle'],
  Education: ['Education', 'Learning', 'StudyTips', 'LearnSomethingNew', 'EducationalContent', 'StudyMotivation', 'LearningTogether', 'KnowledgeSharing', 'LearningJourney'],
  Entertainment: ['Entertainment', 'FunMoments', 'CreativeContent', 'JustForFun', 'EntertainmentVideo', 'ComedyAndFun', 'VideoCreator', 'CreativeIdeas', 'GoodTimes']
};
function makeHashtags(topic, category, language, offset) {
  const words = topic.match(/[\p{L}\p{M}\p{N}]+/gu) || [];
  const tag = words.slice(0, 4).map(word => word.charAt(0).toLocaleUpperCase() + word.slice(1)).join('').slice(0, 60);
  const pool = [...categoryTags[category], ...(language === 'ne' ? ['NepaliCreators', 'नेपाली'] : ['ContentCreator', 'CreatorCommunity'])];
  const rotated = pool.slice(offset % pool.length).concat(pool.slice(0, offset % pool.length));
  const candidates = [tag, ...rotated, ...categoryTags[category]];
  return [...new Map(candidates.filter(Boolean).map(value => [value.toLocaleLowerCase(), value])).values()].slice(0, 10).map(value => '#' + value).join(' ');
}
function generate() {
  const topic = topicInput.value.trim().replace(/\s+/g, ' ');
  if (!topic) { topicInput.setCustomValidity('Please enter a video topic.'); topicInput.reportValidity(); return; }
  topicInput.setCustomValidity('');
  const language = form.elements.language.value;
  const key = JSON.stringify([topic, categoryInput.value, styleInput.value, language]);
  if (key !== previousKey) generation = 0;
  previousKey = key;
  const options = templates[language][styleInput.value];
  const categoryOptions = categoryCaptions[language][categoryInput.value];
  const styleOffset = ['Creative', 'Funny', 'Inspirational', 'Professional', 'Short'].indexOf(styleInput.value);
  captionsElement.replaceChildren();
  for (let i = 0; i < 10; i++) {
    const categoryCaption = categoryOptions[(i + generation * 3 + styleOffset) % categoryOptions.length];
    const styleCaption = options[(generation * 10 + i) % options.length];
    const topicLabel = language === 'ne' ? 'आजको विषय' : 'Today’s topic';
    const caption = i < 2 ? `${topicLabel}: ${topic}\n${categoryCaption}` : (i < 6 ? `${categoryCaption} ${styleCaption}` : categoryCaption);
    const card = document.createElement('div'); card.className = 'caption-card';
    const text = document.createElement('p'); text.textContent = caption;
    const button = document.createElement('button'); button.type = 'button'; button.className = 'copy-button'; button.textContent = 'Copy'; button.setAttribute('aria-label', 'Copy caption ' + (i + 1));
    button.addEventListener('click', () => copyText(caption, button, 'Copy'));
    card.append(text, button); captionsElement.append(card);
  }
  hashtagsElement.textContent = makeHashtags(topic, categoryInput.value, language, generation);
  emptyState.hidden = true; results.hidden = false; generation++;
  statusElement.textContent = 'Ten caption ideas and ten hashtags generated.';
}
async function copyText(text, button, original) {
  try {
    let copied = false;
    if (navigator.clipboard && window.isSecureContext) {
      try { await navigator.clipboard.writeText(text); copied = true; } catch { /* Try the fallback. */ }
    }
    if (!copied) {
      const helper = document.createElement('textarea'); helper.value = text; helper.style.position = 'fixed'; helper.style.opacity = '0'; document.body.append(helper); helper.select();
      try { copied = document.execCommand('copy'); } finally { helper.remove(); }
      if (!copied) throw new Error('Copy failed');
    }
    button.textContent = 'Copied!'; statusElement.textContent = 'Copied to clipboard.';
    setTimeout(() => { button.textContent = original; }, 1800);
  } catch { statusElement.textContent = 'Copy failed. Please select the text and copy it manually.'; button.textContent = 'Copy failed'; setTimeout(() => { button.textContent = original; }, 1800); }
}
topicInput.addEventListener('input', () => { topicInput.setCustomValidity(''); document.getElementById('char-count').textContent = `${topicInput.value.length} / 160`; });
form.addEventListener('submit', event => { event.preventDefault(); generate(); });
document.getElementById('regenerate').addEventListener('click', generate);
document.getElementById('copy-hashtags').addEventListener('click', event => copyText(hashtagsElement.textContent, event.currentTarget, 'Copy hashtags'));
document.getElementById('clear').addEventListener('click', () => { form.reset(); topicInput.setCustomValidity(''); document.getElementById('char-count').textContent = '0 / 160'; captionsElement.replaceChildren(); hashtagsElement.textContent = ''; results.hidden = true; emptyState.hidden = false; generation = 0; previousKey = ''; statusElement.textContent = 'Form cleared.'; topicInput.focus(); });
