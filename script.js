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

const templates = {
  en: {
    Funny: ['{topic}: because apparently this is my personality now. 😅', 'Me trying to be normal about {topic}... anyway. 😂', 'Proof that {topic} seemed like a good idea at the time. ✨', 'A little {topic}, a lot of questionable decisions. 😎', 'If you need me, I’ll be making {topic} my entire mood.'],
    Inspirational: ['A little reminder: {topic} is worth showing up for. ✨', 'Every moment of {topic} is a step toward something beautiful. 🌱', 'Let {topic} remind you how far you can go. 💫', 'Start where you are. Find your own magic in {topic}.', 'Here’s to progress, possibility, and {topic}. 🤍'],
    Professional: ['A closer look at {topic} and the moments that matter.', 'Exploring {topic}, one thoughtful step at a time.', 'Sharing a fresh perspective on {topic}.', 'Behind the scenes of {topic}: intention in action.', 'The details make the difference. Today’s focus: {topic}.'],
    Short: ['Just {topic} things. ✨', 'A moment for {topic}. 🤍', '{topic}, on repeat. 🔁', 'More of this: {topic}.', 'Currently: {topic}. 💫'],
    Creative: ['Collecting little moments of {topic} like they’re magic. ✨', 'A little glimpse into a world called {topic}. 💫', 'If this moment had a title, it would be {topic}.', 'Consider this your sign to find the beauty in {topic}. 🌈', 'Some stories are better told through {topic}. 🎬']
  },
  ne: {
    Funny: ['{topic}: अब त यही नै मेरो व्यक्तित्व भयो जस्तो छ। 😅', '{topic} मा सामान्य बन्न खोज्दै... तर सकिनँ। 😂', '{topic} राम्रो विचार लागेकै थियो नि! ✨', 'अलिकति {topic}, धेरै रमाइलो। 😎', 'आजको मूड: {topic} र हाँसो।'],
    Inspirational: ['सानो सम्झना: {topic} का लागि अघि बढिरहनुहोस्। ✨', '{topic} को हरेक पल नयाँ सुरुवात हो। 🌱', '{topic} ले तपाईंलाई आफ्नै यात्रामा विश्वास दिलाओस्। 💫', 'जहाँ हुनुहुन्छ, त्यहीँबाट सुरु गर्नुहोस्। {topic} मा आफ्नो जादू खोज्नुहोस्।', 'प्रगति, सम्भावना र {topic} को नाममा। 🤍'],
    Professional: ['{topic} को एउटा विचारशील झलक।', '{topic} लाई नयाँ दृष्टिकोणबाट हेर्दै।', '{topic} बारे केही महत्त्वपूर्ण पलहरू।', '{topic} को पर्दा पछाडि: उद्देश्यसहितको काम।', 'हरेक विवरण महत्त्वपूर्ण छ। आजको विषय: {topic}।'],
    Short: ['बस्, {topic}। ✨', '{topic} को एक पल। 🤍', '{topic}, फेरि पनि। 🔁', 'आजको रोजाइ: {topic}।', 'अहिलेको मूड: {topic}। 💫'],
    Creative: ['{topic} का साना पलहरूलाई जादूझैँ सँगाल्दै। ✨', '{topic} नामको संसारमा एउटा झलक। 💫', 'यो पलको नाम राख्नुपरे: {topic}।', '{topic} मा लुकेको सुन्दरता खोज्ने संकेत। 🌈', 'केही कथाहरू {topic} मार्फत नै सुन्दर लाग्छन्। 🎬']
  }
};
const categoryTags = {
  Nature: ['Nature', 'NatureLovers', 'Outdoors', 'NaturePhotography'], Travel: ['Travel', 'TravelDiary', 'Explore', 'TravelMoments'], Motivation: ['Motivation', 'DailyMotivation', 'GrowthMindset', 'KeepGoing'], Lifestyle: ['Lifestyle', 'EverydayMoments', 'DailyLife', 'LifestyleCreator'], Business: ['Business', 'Entrepreneurship', 'BusinessTips', 'SmallBusiness'], Fitness: ['Fitness', 'FitnessJourney', 'Workout', 'HealthyHabits'], Education: ['Education', 'Learning', 'StudyTips', 'LearnSomethingNew'], Entertainment: ['Entertainment', 'FunMoments', 'CreativeContent', 'JustForFun']
};
function makeHashtags(topic, category, language) {
  const words = topic.match(/[\p{L}\p{N}]+/gu) || [];
  const topicTag = words.slice(0, 4).map(word => word.charAt(0).toLocaleUpperCase() + word.slice(1)).join('').slice(0, 60);
  const tags = [topicTag, ...categoryTags[category], ...(language === 'ne' ? ['NepaliCreators', 'नेपाली'] : ['ContentCreator'])].filter(Boolean);
  return [...new Map(tags.map(tag => [tag.toLocaleLowerCase(), tag])).values()].map(tag => '#' + tag).join(' ');
}
function generate() {
  const topic = topicInput.value.trim();
  if (!topic) { topicInput.setCustomValidity('Please enter a video topic.'); topicInput.reportValidity(); return; }
  topicInput.setCustomValidity('');
  const language = form.elements.language.value;
  const options = templates[language][styleInput.value];
  captionsElement.replaceChildren();
  for (let i = 0; i < 3; i++) {
    const caption = options[(generation + i) % options.length].replaceAll('{topic}', topic);
    const card = document.createElement('div'); card.className = 'caption-card';
    const text = document.createElement('p'); text.textContent = caption;
    const button = document.createElement('button'); button.type = 'button'; button.className = 'copy-button'; button.textContent = 'Copy'; button.setAttribute('aria-label', 'Copy caption ' + (i + 1));
    button.addEventListener('click', () => copyText(caption, button, 'Copy'));
    card.append(text, button); captionsElement.append(card);
  }
  hashtagsElement.textContent = makeHashtags(topic, categoryInput.value, language);
  emptyState.hidden = true; results.hidden = false; generation++;
  statusElement.textContent = 'Three caption ideas and hashtags generated.';
}
async function copyText(text, button, original) {
  try {
    if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(text);
    else {
      const helper = document.createElement('textarea'); helper.value = text; helper.style.position = 'fixed'; helper.style.opacity = '0'; document.body.append(helper); helper.select();
      const copied = document.execCommand('copy'); helper.remove(); if (!copied) throw new Error('Copy failed');
    }
    button.textContent = 'Copied!'; statusElement.textContent = 'Copied to clipboard.';
    setTimeout(() => { button.textContent = original; }, 1800);
  } catch { statusElement.textContent = 'Copy failed. Please select the text and copy it manually.'; button.textContent = 'Copy failed'; setTimeout(() => { button.textContent = original; }, 1800); }
}
topicInput.addEventListener('input', () => { topicInput.setCustomValidity(''); document.getElementById('char-count').textContent = `${topicInput.value.length} / 160`; });
form.addEventListener('submit', event => { event.preventDefault(); generate(); });
document.getElementById('regenerate').addEventListener('click', generate);
document.getElementById('copy-hashtags').addEventListener('click', event => copyText(hashtagsElement.textContent, event.currentTarget, 'Copy hashtags'));
document.getElementById('clear').addEventListener('click', () => { form.reset(); topicInput.setCustomValidity(''); document.getElementById('char-count').textContent = '0 / 160'; captionsElement.replaceChildren(); hashtagsElement.textContent = ''; results.hidden = true; emptyState.hidden = false; generation = 0; statusElement.textContent = 'Form cleared.'; topicInput.focus(); });
