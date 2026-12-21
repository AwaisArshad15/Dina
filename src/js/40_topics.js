const TOPICS = [];

function defTopic(t) {
  TOPICS.push(t);
}

function topicsFor(subject) {
  return TOPICS.filter(function (t) { return t.subject === subject; });
}

function nextTopic(subject) {
  return topicsFor(subject)[0] || null;
}

function levelOf(topic, n) {
  return topic.levels.filter(function (l) { return l.n === n; })[0] || null;
}
