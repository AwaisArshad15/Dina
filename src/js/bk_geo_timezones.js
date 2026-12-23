// Geography G10: Time zones. 12 levels. Prefix gx.

function gxZonesSVG(cap, n) {
  let s = tpBg(cap, "#dfe9f3", "#eef3ec");
  const T = function (x, y, t, sz, extra) { return '<text class="svgt" x="' + x + '" y="' + y + '" text-anchor="middle" style="font-size:' + (sz || 10) + 'px;' + (extra || "") + '">' + t + "</text>"; };
  let bands = "";
  for (let k = -12; k <= 12; k++) {
    const x0 = Math.max(20, 200 + 15 * k - 7.5), x1 = Math.min(380, 200 + 15 * k + 7.5);
    const fill = k === 0 ? "#f3c9bf" : (k % 2 ? "#cfe3f3" : "#e4eef7");
    bands += '<rect x="' + x0 + '" y="92" width="' + (x1 - x0) + '" height="56" fill="' + fill + '" stroke="#8aa0b8" stroke-width="0.6"/>';
  }
  let g = '<g data-seq="0/3" data-rise="6" data-ms="560">' + bands + '<rect x="20" y="92" width="360" height="56" fill="none" stroke="' + INK + '" stroke-width="1.6"/></g>';
  const ticks = [[-12, "-12"], [-6, "-6"], [0, "0"], [6, "+6"], [12, "+12"]];
  g += '<g data-seq="1/3" data-rise="6" data-ms="560">' + ticks.map(function (t) { return T(200 + 15 * t[0], 164, t[1], 11); }).join("") + T(200, 184, "Hours from UTC", 10) + "</g>";
  let top = T(110, 66, "West: behind", 11) + T(290, 66, "East: ahead", 11);
  if (n === 1) {
    top += '<line x1="215" y1="74" x2="215" y2="92" stroke="#c8432f" stroke-width="2"/><line x1="245" y1="74" x2="245" y2="92" stroke="#c8432f" stroke-width="2"/>';
    top += '<text class="svgt" x="213" y="86" text-anchor="end" style="font-size:10px">Rome +1</text><text class="svgt" x="247" y="86" text-anchor="start" style="font-size:10px">Riyadh +3</text>';
    top = top.replace(T(110, 66, "West: behind", 11), T(110, 56, "West: behind", 11)).replace(T(290, 66, "East: ahead", 11), T(290, 56, "East: ahead", 11));
  }
  g += '<g data-seq="2/3" data-rise="6" data-ms="560">' + top + "</g>";
  return s + g + kCap(cap);
}

(function () {
  const SRC = [
    { id: "OAK-TZ2", text: "Oak National Academy, Longitude and time zones (Year 6): time zones east of the Prime Meridian are UTC (or GMT) plus and those to the west are minus; Earth is divided into 24 standard meridians at intervals of 15 degrees, the basis for 24 time zones; time zones are measured from the Prime Meridian at 0 degrees longitude, where the time is Coordinated Universal Time (UTC); a misconception is that UTC and GMT are the same (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/longitude-and-time-zones" },
    { id: "OAK-IDL", text: "Oak National Academy, The International Date Line and time (Year 6): the International Date Line is 180 degrees from the Prime Meridian and is the place where the date changes; meridians are the basis of the 24 time zones but many deviate from the meridian to fit national borders; countries sometimes change time zone, for example Kazakhstan moved in 2024 from two time zones to one, UTC+5; Earth takes one hour to rotate 15 degrees (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/the-international-date-line-and-time" },
    { id: "OAK-DIFF", text: "Oak National Academy, What time is it in different countries: time in countries east of the Prime Meridian is always ahead of that in the UK; a common misconception is that there are only 24 time zones, but some countries have half-hour time zones, so there are more than 24 in the world (checked 23 Dec 2026).", url: "https://thenational.academy/pupils/lessons/what-time-is-it-in-different-countries-c8w34r/video" },
    { id: "OAK-TRAVEL", text: "Oak National Academy, Travel and time (Year 6): Italy is one hour ahead of the UK (UTC plus one); a flight from London to Orlando taking nine hours and leaving at 12 UTC lands at 4 pm because Orlando is five hours behind UTC; daylight saving is turning the clocks forward one hour in spring and back to standard time in autumn (checked 23 Dec 2026).", url: "https://www.thenational.academy/pupils/lessons/travel-and-time/video" },
    { id: "NG-FLEM", text: "National Geographic Education, MapMaker world time zones: Sir Sanford Fleming proposed dividing the Earth into 24 one-hour time zones using longitude lines 15 degrees apart; an international conference in 1884 chose a common prime meridian to base time zones on; China, a very large country, uses only one time zone, while many places in the Middle East use half-hour zones (checked 23 Dec 2026).", url: "https://education.nationalgeographic.org/resource/mapmaker-world-time-zones/" },
    { id: "NIST-GMT", text: "NIST, time zones history: the Royal Observatory in Greenwich began sending time by telegraph in 1852 and by 1855 most of Britain used Greenwich time; with a 24-hour day and 360 degrees of longitude the 24 time zones are 15 degrees wide on average (checked 23 Dec 2026).", url: "https://www.nist.gov/node/446016" },
    { id: "TAD-NUM", text: "timeanddate.com, How many time zones are there (secondary): ideally each zone covers 15 degrees with one hour between neighbours, giving 24; to find the zone, divide the longitude by 15, so 150 degrees west is 10 hours behind UTC and 75 degrees east is 5 hours ahead; the International Date Line and half-hour and 45-minute zones add more (checked 23 Dec 2026, secondary source).", url: "https://www.timeanddate.com/time/current-number-time-zones.html" },
    { id: "TAD-RUH", text: "timeanddate.com, Riyadh (secondary): Riyadh is on Arabia Standard Time, UTC plus 3 hours, with no clock changes in 2020 to 2029 (checked 23 Dec 2026, secondary source).", url: "https://www.timeanddate.com/time/zone/saudi-arabia/riyadh" },
    { id: "TZ24-RUH", text: "24timezones.com, World time Riyadh (secondary): Riyadh is at about 24 degrees 41 minutes north and 46 degrees 43 minutes east (checked 23 Dec 2026, secondary source).", url: "https://24timezones.com/riyadh/time" },
    { id: "MB-IDL", text: "Manitoba Education, Understanding and using time zones (secondary): the International Date Line is at about 180 degrees longitude and bends so it does not pass through populated areas; travelling east across it takes the traveller back one day and travelling west takes them forward one day (checked 23 Dec 2026, secondary source).", url: "https://www.edu.gov.mb.ca/k12/cur/socstud/foundation_gr7/blms/7-1-1e.pdf" },
    { id: "GEO-DIO", text: "Geographical magazine, The curious geography of time (secondary): only 3.8 kilometres of water separate Russia's Big Diomede and America's Little Diomede, often called Yesterday and Tomorrow because the International Date Line runs between them (checked 23 Dec 2026, secondary source).", url: "https://geographical.co.uk/news/the-curious-geography-of-time" },
    { id: "NC-TZ", text: "National Curriculum in England, geography, key stage 2 locational knowledge: pupils understand the position and significance of lines of latitude and longitude, the Prime/Greenwich Meridian and time zones (including day and night) (checked 23 Dec 2026).", url: "https://www.gov.uk/government/publications/national-curriculum-in-england-geography-programmes-of-study/national-curriculum-in-england-geography-programmes-of-study" }
  ];
  function lv(n, think, skill, lesson, doo, quiz) { return { n: n, think: think, skill: skill, lesson: lesson, do: doo, quiz: quiz }; }
  const SORTCFG = { prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first." };

  defTopic({
    id: "geo-timezones", subject: "social", geo: true, year: 4, strand: "Geography: time zones", title: "Time zones", status: "complete", sources: SRC,
    levels: [
      lv(1, "place", "zones-ahead-behind", [
        { say: "The Earth turns, so it is not the same time everywhere at once. The world is split into time zones.", svg: gxZonesSVG("Time zones", 0), fact: "Pupils learn the position and significance of the Prime Meridian and time zones (National Curriculum).", words: [["time zone", "an area that keeps the same clock time"]] },
        { say: "Time is measured from the Prime Meridian at 0 degrees longitude. The time there is called UTC.", svg: gxZonesSVG("Zero at the Prime Meridian", 0), fact: "Time zones are measured from the Prime Meridian at 0 degrees longitude, where the time is UTC (Oak National Academy).", words: [["UTC", "Coordinated Universal Time, the time at the Prime Meridian"]] },
        { say: "East of the Prime Meridian time is ahead. West of it time is behind.", svg: gxZonesSVG("East ahead, west behind", 0), predict: P("A place east of the Prime Meridian is...", ["Ahead of UTC", "Behind UTC"], 0, "Ahead."), fact: "Time zones east of the Prime Meridian are UTC plus; those to the west are UTC minus (Oak National Academy).", words: [["ahead", "later on the clock"]] },
        { say: "So we write zones as plus or minus. Rome is plus 1. Riyadh is plus 3.", svg: gxZonesSVG("Rome and Riyadh", 1), fact: "Italy is one hour ahead of the UK (Oak); Riyadh is UTC plus 3 (timeanddate, secondary).", words: [["behind", "earlier on the clock"]] }
      ], { engine: "explain", cfg: { title: "Ahead or behind", hint: "East is ahead.", cases: [
        { story: "Time zones: how do we read a zone?", slots: [
          SL("Time is measured from the...", "Prime Meridian", [["Equator", "place-swap"], ["North Pole", "place-swap"]], "Prime Meridian."),
          SL("The time there is called...", "UTC", [["noon only", "word-guess"], ["midnight only", "word-guess"]], "UTC."),
          SL("East of it, time is...", "ahead", [["behind", "time-direction"], ["the same", "time-direction"]], "Ahead."),
          SL("West of it, time is...", "behind", [["ahead", "time-direction"], ["the same", "time-direction"]], "Behind.")] },
        { story: "Time zones: what do the numbers mean?", slots: [
          SL("UTC plus 3 means 3 hours...", "ahead of UTC", [["behind UTC", "time-direction"], ["after midnight always", "word-guess"]], "Ahead."),
          SL("UTC minus 5 means 5 hours...", "behind UTC", [["ahead of UTC", "time-direction"], ["before sunrise always", "word-guess"]], "Behind."),
          SL("Rome is UTC plus...", "1", [["10", "number-swap"], ["12", "number-swap"]], "Plus 1."),
          SL("Riyadh is UTC plus...", "3", [["13", "number-swap"], ["30", "number-swap"]], "Plus 3.")] }
      ] } }, [
        Q("From which line are time zones measured?", "The Prime Meridian", [["The Equator", "place-swap"], ["The Tropic of Cancer", "place-swap"]], "Prime Meridian.", "OAK-TZ2"),
        Q("Which direction is time ahead of UTC?", "East", [["West", "time-direction"], ["North", "time-direction"]], "East.", "OAK-TZ2"),
        Q("Which direction is time behind UTC?", "West", [["East", "time-direction"], ["South", "time-direction"]], "West.", "OAK-TZ2"),
        Q("How far ahead of the UK is Italy?", "One hour", [["Five hours", "number-swap"], ["Ten hours", "number-swap"]], "One hour.", "OAK-TRAVEL"),
        Q("What is Riyadh's offset from UTC?", "Plus 3 hours", [["Minus 3 hours", "time-direction"], ["Plus 13 hours", "number-swap"]], "Plus 3.", "TAD-RUH"),
        Q("What does time zone mean?", "An area that keeps the same clock time", [["A kind of map", "word-guess"], ["A season", "word-guess"]], "Same clock time.", "OAK-TZ2", true)
      ]),
      lv(2, "observe", "fifteen-degrees", [
        { say: "The Earth is divided into 24 standard meridians. They are 15 degrees apart. They are the basis for 24 time zones.", svg: gxZonesSVG("24 zones", 0), fact: "Earth is divided into 24 standard meridians at intervals of 15 degrees, the basis for 24 time zones (Oak National Academy).", words: [["meridian", "a line of longitude running north to south"]] },
        { say: "A whole turn is 360 degrees. A day is 24 hours. So the Earth turns 15 degrees every hour.", svg: tpChain(["360 degrees", "÷ 24 hours", "15 degrees an hour"]), predict: P("How many degrees does the Earth turn in one hour?", ["15", "24", "60"], 0, "15."), fact: "Earth takes one hour to rotate 15 degrees (Oak National Academy).", words: [["rotate", "to turn round"]] },
        { say: "That is why each zone is 15 degrees wide on average. One zone is one hour from its neighbour.", svg: gxZonesSVG("One zone, one hour", 0), fact: "With 24 hours and 360 degrees, the 24 time zones are 15 degrees wide on average (NIST).", words: [["average", "a typical middle value"]] },
        { say: "To find a zone, divide the longitude by 15. Seventy-five degrees east divided by 15 is 5. That place is UTC plus 5.", svg: tpChain(["75 degrees east", "÷ 15", "UTC plus 5"]), fact: "75 degrees east divided by 15 gives 5 hours ahead of UTC (timeanddate, secondary).", words: [["divide", "to share into equal parts"]] }
      ], { engine: "predict", cfg: { title: "Degrees and hours", beats: [
        { say: "How many degrees does the Earth turn in 2 hours?", svg: tpChain(["15 x 2", "?"]), reveal: tpChain(["15 x 2", "30 degrees"]), predict: P("How many degrees?", ["30", "15", "45"], 0, "30.") },
        { say: "How many hours does it take the Earth to turn 90 degrees?", svg: tpChain(["90 ÷ 15", "?"]), reveal: tpChain(["90 ÷ 15", "6 hours"]), predict: P("How many hours?", ["6", "9", "15"], 0, "6.") },
        { say: "A place at 45 degrees east: which zone?", svg: tpChain(["45 ÷ 15", "?"]), reveal: tpChain(["45 ÷ 15", "UTC plus 3"]), predict: P("Which zone?", ["UTC plus 3", "UTC plus 4", "UTC minus 3"], 0, "Plus 3.") }
      ] } }, [
        Q("How many standard meridians divide the Earth for time zones?", "24", [["12", "number-swap"], ["60", "number-swap"]], "24.", "OAK-TZ2"),
        Q("How many degrees apart are the standard meridians?", "15", [["24", "number-swap"], ["30", "number-swap"]], "15.", "OAK-TZ2"),
        Q("How long does the Earth take to rotate 15 degrees?", "One hour", [["One day", "number-swap"], ["One minute", "number-swap"]], "One hour.", "OAK-IDL"),
        Q("How many degrees are in a whole turn of the Earth?", "360", [["180", "number-swap"], ["24", "number-swap"]], "360.", "NIST-GMT"),
        Q("What do we divide the longitude by to find the zone?", "15", [["24", "number-swap"], ["360", "number-swap"]], "15.", "TAD-NUM"),
        Q("What does rotate mean?", "To turn round", [["To fall down", "word-guess"], ["To go straight", "word-guess"]], "Turn round.", "OAK-IDL", true)
      ]),
      lv(3, "infer", "why-east-is-ahead", [
        { say: "The Sun does not shine on the whole Earth at once. The Earth turns, so places in the east see the Sun first.", svg: gxZonesSVG("The Sun reaches the east first", 0), fact: "Time in countries east of the Prime Meridian is always ahead of that in the UK (Oak National Academy).", words: [["sunrise", "when the Sun first appears in the morning"]] },
        { say: "So when it is noon in London it is already afternoon in Riyadh. Riyadh is 3 hours ahead.", svg: tpCards("Noon in the UK", [["London", "12:00 noon"], ["Riyadh", "3:00 pm"]], ["#2f5fd0", "#17856b"]), predict: P("When it is noon in the UK (on GMT), what time is it in Riyadh?", ["3 pm", "9 am", "noon"], 0, "3 pm."), fact: "Riyadh is UTC plus 3 (timeanddate, secondary). The UK is on GMT in winter.", words: [["noon", "twelve o'clock in the middle of the day"]] },
        { say: "Riyadh is at about 46 degrees east. 46 divided by 15 is a little over 3. That fits UTC plus 3.", svg: tpChain(["About 46 east", "÷ 15 is about 3", "UTC plus 3"]), fact: "Riyadh is at about 46 degrees 43 minutes east (24timezones, secondary).", words: [["about", "close to but not exact"]] },
        { say: "The zone follows the longitude, so we can infer a place's time zone from where it sits east or west.", svg: gxZonesSVG("Longitude gives the zone", 1), fact: "Meridians are the basis for the 24 time zones (Oak National Academy).", words: [["infer", "to work something out from clues"]] }
      ], { engine: "explain", cfg: { title: "Why east is ahead", hint: "The Sun reaches the east first.", cases: [
        { story: "Time zones: why is Riyadh ahead of London?", slots: [
          SL("Riyadh is...", "east of London", [["west of London", "place-swap"], ["at the North Pole", "place-swap"]], "East."),
          SL("The Sun reaches the east...", "first", [["last", "time-direction"], ["never", "time-direction"]], "First."),
          SL("So Riyadh's clock is...", "ahead", [["behind", "time-direction"], ["stopped", "time-direction"]], "Ahead."),
          SL("When it is noon in the UK it is 3 pm in...", "Riyadh", [["Orlando", "place-swap"], ["the Pacific", "place-swap"]], "Riyadh.")] },
        { story: "Time zones: working out a place's zone.", slots: [
          SL("We start from the place's...", "longitude", [["latitude", "word-guess"], ["height", "word-guess"]], "Longitude."),
          SL("We divide it by...", "15", [["24", "number-swap"], ["90", "number-swap"]], "15."),
          SL("If the place is east, the zone is UTC...", "plus", [["minus", "time-direction"], ["zero", "time-direction"]], "Plus."),
          SL("If the place is west, the zone is UTC...", "minus", [["plus", "time-direction"], ["zero", "time-direction"]], "Minus.")] }
      ] } }, [
        Q("Which places see the Sun first?", "Places further east", [["Places further west", "time-direction"], ["Places at the poles only", "time-direction"]], "East.", "OAK-DIFF"),
        Q("Is time east of the UK ahead or behind?", "Ahead", [["Behind", "time-direction"], ["The same", "time-direction"]], "Ahead.", "OAK-DIFF"),
        Q("When it is noon in the UK on GMT, what is the time in Riyadh?", "3 pm", [["9 am", "calc-slip"], ["noon", "calc-slip"]], "3 pm.", "TAD-RUH"),
        Q("About how far east is Riyadh?", "46 degrees", [["4 degrees", "number-swap"], ["146 degrees", "number-swap"]], "46 degrees.", "TZ24-RUH"),
        Q("What do we use to infer a place's time zone?", "Its longitude", [["Its latitude", "word-guess"], ["Its height", "word-guess"]], "Longitude.", "TAD-NUM"),
        Q("What does infer mean?", "To work something out from clues", [["To guess wildly", "word-guess"], ["To copy exactly", "word-guess"]], "Work out.", "OAK-DIFF", true)
      ]),
      lv(4, "evidence", "check-time-claims", [
        { say: "Claim one: UTC and GMT are the same. Oak lists this as a misconception. UTC is a time standard. GMT is the mean time at Greenwich.", svg: tpCards("Two names", [["UTC", "A time standard"], ["GMT", "Time at Greenwich"]], ["#2f5fd0", "#c8761f"]), fact: "A common misconception is that UTC and GMT are the same (Oak National Academy).", words: [["standard", "an agreed rule or measure"]] },
        { say: "Claim two: there are only 24 time zones. Some countries use half-hour zones, so there are more than 24.", svg: gxZonesSVG("More than 24", 0), fact: "There are more than 24 time zones in the world because some countries have half-hour zones (Oak National Academy).", words: [["half-hour zone", "a zone 30 minutes from its neighbour"]] },
        { say: "Claim three: a big country needs many zones. China is very large but uses only one.", svg: tpCards("Big country", [["China", "One time zone"], ["Rule of 15 degrees", "Would give several"]], ["#c8432f", "#2f5fd0"]), fact: "China, a very large country, uses only one time zone (National Geographic Education).", words: [["border", "the line between two countries"]] },
        { say: "Claim four: zones follow the meridians exactly. Many deviate to fit national borders.", svg: gxZonesSVG("Borders bend zones", 0), fact: "Many time zones deviate from the meridian to fit national or state borders (Oak National Academy).", words: [["deviate", "to move away from a straight line"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Time zones: Hana says UTC and GMT are exactly the same thing.", "Is Hana right?", "No, Oak lists that as a misconception", [["Yes, always identical", "overclaim"], ["Yes, but only in Rome", "overclaim"]], "Not the same.", "OAK-TZ2"),
        CL("Time zones: Ivo says there are exactly 24 time zones in the world.", "Is Ivo right?", "No, half-hour zones make more than 24", [["Yes, one for each hour", "overclaim"], ["Yes, one for each country", "overclaim"]], "More than 24.", "OAK-DIFF"),
        CL("Time zones: Jay says a very large country must have many time zones.", "Is Jay right?", "No, China is large but uses one", [["Yes, always at least ten", "overclaim"], ["Yes, China uses nine", "overclaim"]], "China uses one.", "NG-FLEM")
      ] } }, [
        Q("Are UTC and GMT exactly the same?", "No, Oak lists that as a misconception", [["Yes, always", "false-certainty"], ["Yes, in winter only", "false-certainty"]], "Not the same.", "OAK-TZ2"),
        Q("Are there only 24 time zones in the world?", "No, there are more", [["Yes, exactly 24", "false-certainty"], ["Yes, 12", "false-certainty"]], "More.", "OAK-DIFF"),
        Q("Why are there more than 24 time zones?", "Some countries use half-hour zones", [["The Earth has gained hours", "overclaim"], ["Each city makes its own", "overclaim"]], "Half-hour zones.", "OAK-DIFF"),
        Q("How many time zones does China use?", "One", [["Five", "number-swap"], ["Twenty-four", "number-swap"]], "One.", "NG-FLEM"),
        Q("Do zones follow meridians exactly?", "No, many deviate to fit borders", [["Yes, always straight", "false-certainty"], ["Yes, but only at sea", "false-certainty"]], "Borders bend them.", "OAK-IDL"),
        Q("What does standard mean?", "An agreed rule or measure", [["A very old thing", "word-guess"], ["A place name", "word-guess"]], "Agreed rule.", "OAK-TZ2", true)
      ]),
      lv(5, "explain", "how-zones-began", [
        { say: "Before zones each town could keep its own time. The Royal Observatory at Greenwich began sending time by telegraph in 1852.", svg: tpChain(["Many local times", "1852 telegraph signal", "One shared time"]), fact: "The Royal Observatory began transmitting time by telegraph in 1852 (NIST).", words: [["telegraph", "a way of sending messages along wires"]] },
        { say: "By 1855 most of Britain used Greenwich time. It spread through the country.", svg: tpChain(["1852", "1855", "Most of Britain"]), predict: P("What did most of Britain use by 1855?", ["Greenwich time", "French time"], 0, "Greenwich time."), fact: "By 1855 most of Britain used Greenwich time (NIST).", words: [["spread", "to reach more places"]] },
        { say: "Sir Sanford Fleming proposed 24 one-hour zones, 15 degrees apart, covering the world.", svg: tpCards("Fleming's idea", [["24 zones", "One hour each"], ["15 degrees", "Apart"]], ["#2f5fd0", "#17856b"]), fact: "Fleming proposed 24 one-hour time zones using longitude lines 15 degrees apart (National Geographic Education).", words: [["propose", "to suggest a plan"]] },
        { say: "In 1884 a conference chose a common prime meridian to base the zones on. Before that, different countries had different prime meridians.", svg: tpChain(["Fleming's plan", "1884 conference", "Greenwich zero"]), fact: "An international conference in 1884 chose a common prime meridian to base time zones on (National Geographic Education).", words: [["conference", "a big meeting to decide things"]] }
      ], { engine: "explain", cfg: { title: "How zones began", hint: "Greenwich, Fleming, 1884.", cases: [
        { story: "Time zones: the early story.", slots: [
          SL("Greenwich began sending time by telegraph in...", "1852", [["1884", "number-swap"], ["1675", "number-swap"]], "1852."),
          SL("Most of Britain used Greenwich time by...", "1855", [["1950", "number-swap"], ["1801", "number-swap"]], "1855."),
          SL("The 24-zone plan was proposed by...", "Fleming", [["Airy", "person-swap"], ["Peel", "person-swap"]], "Fleming."),
          SL("Each zone in his plan was...", "one hour", [["one day", "number-swap"], ["one minute", "number-swap"]], "One hour.")] },
        { story: "Time zones: the 1884 decision.", slots: [
          SL("The conference was in...", "1884", [["1852", "number-swap"], ["1950", "number-swap"]], "1884."),
          SL("It chose a common...", "prime meridian", [["Equator", "place-swap"], ["capital city", "place-swap"]], "Prime meridian."),
          SL("Before that, countries had...", "different prime meridians", [["no clocks", "false-certainty"], ["the same one", "false-certainty"]], "Different ones."),
          SL("Zones are based on the meridian at...", "Greenwich", [["Cairo", "place-swap"], ["Sydney", "place-swap"]], "Greenwich.")] }
      ] } }, [
        Q("When did Greenwich begin sending time by telegraph?", "1852", [["1884", "number-swap"], ["1675", "number-swap"]], "1852.", "NIST-GMT"),
        Q("By which year did most of Britain use Greenwich time?", "1855", [["1801", "number-swap"], ["1950", "number-swap"]], "1855.", "NIST-GMT"),
        Q("Who proposed 24 one-hour zones?", "Sir Sanford Fleming", [["Sir George Airy", "person-swap"], ["Robert Peel", "person-swap"]], "Fleming.", "NG-FLEM"),
        Q("How far apart were the lines in his plan?", "15 degrees", [["24 degrees", "number-swap"], ["1 degree", "number-swap"]], "15 degrees.", "NG-FLEM"),
        Q("In which year did a conference pick a common prime meridian?", "1884", [["1852", "number-swap"], ["1855", "number-swap"]], "1884.", "NG-FLEM"),
        Q("What is a telegraph?", "A way of sending messages along wires", [["A kind of clock", "word-guess"], ["A type of map", "word-guess"]], "Messages by wire.", "NIST-GMT", true)
      ]),
      lv(6, "compare", "plus-or-minus", [
        { say: "Compare places by their zone. Rome is UTC plus 1. Riyadh is UTC plus 3. Kazakhstan is UTC plus 5.", svg: tpBars("Hours ahead of UTC", [["Rome", 1, "#2f5fd0"], ["Riyadh", 3, "#17856b"], ["Kazakhstan", 5, "#c8761f"]], 6, " h"), fact: "Italy is UTC plus 1 (Oak); Riyadh plus 3 (timeanddate, secondary); Kazakhstan plus 5 since 2024 (Oak).", words: [["compare", "to look at how things are alike and different"]] },
        { say: "West of the Prime Meridian the zones are minus. Orlando is five hours behind UTC.", svg: tpBars("Hours behind UTC", [["Orlando", 5, "#8a4a9e"], ["150 degrees west", 10, "#c8432f"]], 12, " h"), predict: P("Orlando is...", ["5 hours behind UTC", "5 hours ahead of UTC"], 0, "Behind."), fact: "Orlando is five hours behind UTC (Oak); 150 degrees west is UTC minus 10 (timeanddate, secondary).", words: [["behind", "earlier on the clock"]] },
        { say: "The bigger the number the further the place is from the Prime Meridian. Plus 8 is further than plus 1.", svg: gxZonesSVG("Further from zero", 1), fact: "Oak asks pupils to order zones by distance from the Prime Meridian, for example plus 1, minus 4, plus 7 and plus 8 (Oak National Academy).", words: [["distance", "how far apart two places are"]] },
        { say: "Compare Riyadh and Orlando. Riyadh is 3 ahead. Orlando is 5 behind. They are 8 hours apart.", svg: tpChain(["Riyadh +3", "Orlando -5", "8 hours apart"]), fact: "Our sum: 3 plus 5 is 8 hours between UTC plus 3 and UTC minus 5.", words: [["apart", "away from each other"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "UTC plus or UTC minus?", hint: "East is plus, west is minus.",
        bins: [{ id: "p", label: "UTC plus (ahead)" }, { id: "m", label: "UTC minus (behind)" }],
        items: [{ id: "a", label: "Rome, plus 1", icon: "block", bin: "p" }, { id: "b", label: "Riyadh, plus 3", icon: "block", bin: "p" }, { id: "c", label: "Kazakhstan, plus 5", icon: "block", bin: "p" }, { id: "d", label: "Orlando, minus 5", icon: "waves", bin: "m" }, { id: "e", label: "150 degrees west, minus 10", icon: "waves", bin: "m" }, { id: "f", label: "75 degrees east, plus 5", icon: "block", bin: "p" }] }, SORTCFG) }, [
        Q("Which of these is ahead of UTC?", "Riyadh", [["Orlando", "time-direction"], ["150 degrees west", "time-direction"]], "Riyadh.", "TAD-RUH"),
        Q("Which of these is behind UTC?", "Orlando", [["Rome", "time-direction"], ["Kazakhstan", "time-direction"]], "Orlando.", "OAK-TRAVEL"),
        Q("Kazakhstan now uses which zone?", "UTC plus 5", [["UTC minus 5", "time-direction"], ["UTC plus 15", "number-swap"]], "Plus 5.", "OAK-IDL"),
        Q("Which place is further from the Prime Meridian in time terms?", "UTC plus 8", [["UTC plus 1", "number-swap"], ["UTC", "number-swap"]], "Plus 8.", "OAK-IDL"),
        Q("What is the 150 degrees west zone?", "UTC minus 10", [["UTC plus 10", "time-direction"], ["UTC minus 15", "number-swap"]], "Minus 10.", "TAD-NUM"),
        Q("What does compare mean?", "To look at how things are alike and different", [["To buy things", "word-guess"], ["To hide things", "word-guess"]], "Alike and different.", "OAK-DIFF", true)
      ]),
      lv(7, "calculate", "time-sums", [
        { say: "Work out the time in another zone. Take the UK time on GMT and add the plus number or take away the minus number.", svg: tpChain(["UK time", "add the zone", "Local time"]), fact: "Italy is UTC plus 1, so one hour ahead of the UK (Oak National Academy).", words: [["add", "to put numbers together"]] },
        { say: "UK noon, Riyadh plus 3. Twelve plus 3 is 15, so 3 pm.", svg: tpChain(["12 + 3", "15:00", "3 pm"]), predict: P("What is 12 + 3 on a 24-hour clock?", ["15:00", "9:00", "13:00"], 0, "15:00."), fact: "Riyadh is UTC plus 3 (timeanddate, secondary).", words: [["24-hour clock", "a clock that counts to 24 instead of 12 twice"]] },
        { say: "A flight leaves London at 12 UTC and takes 9 hours. It lands at 21 UTC. Orlando is 5 behind. 21 minus 5 is 16, so 4 pm.", svg: tpChain(["12 + 9 = 21", "21 - 5 = 16", "4 pm in Orlando"]), predict: P("What is 21 minus 5?", ["16", "26", "15"], 0, "16."), fact: "A nine-hour flight from London leaving at 12 UTC lands at 4 pm in Orlando, five hours behind UTC (Oak National Academy).", words: [["depart", "to leave"]] },
        { say: "To find the zone from longitude: 150 degrees west divided by 15 is 10. So UTC minus 10.", svg: tpChain(["150 ÷ 15 = 10", "West", "UTC minus 10"]), fact: "150 degrees west divided by 15 is 10 hours behind UTC (timeanddate, secondary).", words: [["longitude", "how far east or west of the Prime Meridian a place is"]] }
      ], { engine: "predict", cfg: { title: "Time sums", beats: [
        { say: "UK noon. What time is it in Rome, one hour ahead?", svg: tpChain(["12 + 1", "?"]), reveal: tpChain(["12 + 1", "1 pm"]), predict: P("What time?", ["1 pm", "11 am", "noon"], 0, "1 pm.") },
        { say: "UK 12 UTC. What time is it in a zone 5 hours behind?", svg: tpChain(["12 - 5", "?"]), reveal: tpChain(["12 - 5", "7 am"]), predict: P("What time?", ["7 am", "5 pm", "noon"], 0, "7 am.") },
        { say: "A flight leaves at 12 UTC and lasts 9 hours. When does it land in UTC?", svg: tpChain(["12 + 9", "?"]), reveal: tpChain(["12 + 9", "21:00 UTC"]), predict: P("What time?", ["21:00 UTC", "3:00 UTC", "9:00 UTC"], 0, "21:00 UTC.") }
      ] } }, [
        Q("What is 12 plus 3?", "15", [["9", "calc-slip"], ["13", "calc-slip"]], "15.", "TAD-RUH"),
        Q("What is 12 plus 9?", "21", [["3", "calc-slip"], ["20", "calc-slip"]], "21.", "OAK-TRAVEL"),
        Q("What is 21 minus 5?", "16", [["26", "calc-slip"], ["15", "calc-slip"]], "16.", "OAK-TRAVEL"),
        Q("What is 150 divided by 15?", "10", [["15", "calc-slip"], ["100", "calc-slip"]], "10.", "TAD-NUM"),
        Q("What is 75 divided by 15?", "5", [["15", "calc-slip"], ["50", "calc-slip"]], "5.", "TAD-NUM"),
        Q("What does depart mean?", "To leave", [["To arrive", "word-guess"], ["To wait", "word-guess"]], "Leave.", "OAK-TRAVEL", true)
      ]),
      lv(8, "interpret", "daylight-saving", [
        { say: "Daylight saving is a different idea from a time zone. It means turning the clocks forward one hour in spring.", svg: tpChain(["Spring", "Clocks forward 1 hour", "Longer evenings"]), fact: "Daylight saving is turning the clocks forward by one hour in spring to make use of longer daylight hours (Oak National Academy).", words: [["daylight saving", "moving the clocks to use more daylight in the evening"]] },
        { say: "In autumn the clocks go back to standard time. There are fewer hours of daylight.", svg: tpChain(["Autumn", "Clocks back 1 hour", "Standard time"]), predict: P("What happens to the clocks in autumn?", ["They go back one hour", "They go forward one hour"], 0, "Back one hour."), fact: "In autumn clocks go back to standard time when there are fewer hours of daylight (Oak National Academy).", words: [["standard time", "the normal time without daylight saving"]] },
        { say: "Not every place does this. Riyadh stays at UTC plus 3 all year with no clock changes.", svg: tpCards("Riyadh", [["All year", "UTC plus 3"], ["Clock changes", "None"]], ["#17856b", "#2f5fd0"]), fact: "Riyadh has no clock changes in 2020 to 2029 (timeanddate, secondary).", words: [["all year", "every month"]] },
        { say: "So a place's zone stays the same but its clock can change for daylight saving. Keep the two ideas apart.", svg: tpCards("Two ideas", [["Time zone", "Set by longitude"], ["Daylight saving", "Clock change for daylight"]], ["#2f5fd0", "#c8761f"]), fact: "Countries occasionally change their time zone for practical or political reasons (Oak National Academy).", words: [["practical", "useful in real life"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Time zone or daylight saving?", hint: "Longitude or clock change?",
        bins: [{ id: "z", label: "Time zone" }, { id: "d", label: "Daylight saving" }],
        items: [{ id: "a", label: "24 meridians 15 degrees apart", icon: "ruler", bin: "z" }, { id: "b", label: "Riyadh is UTC plus 3", icon: "ruler", bin: "z" }, { id: "c", label: "Clocks forward in spring", icon: "paper", bin: "d" }, { id: "d", label: "Clocks back in autumn", icon: "paper", bin: "d" }, { id: "e", label: "Measured from the Prime Meridian", icon: "ruler", bin: "z" }, { id: "f", label: "Longer evenings in summer", icon: "paper", bin: "d" }] }, SORTCFG) }, [
        Q("What does daylight saving do in spring?", "Moves the clocks forward one hour", [["Moves the clocks back one hour", "time-direction"], ["Stops the clocks", "time-direction"]], "Forward.", "OAK-TRAVEL"),
        Q("What happens to the clocks in autumn?", "They go back to standard time", [["They go forward two hours", "time-direction"], ["They stop", "time-direction"]], "Back.", "OAK-TRAVEL"),
        Q("Does Riyadh change its clocks?", "No, it stays UTC plus 3", [["Yes, every spring", "false-certainty"], ["Yes, every autumn", "false-certainty"]], "No.", "TAD-RUH"),
        Q("What sets a place's time zone?", "Its position east or west", [["The clock change", "word-guess"], ["Its height", "word-guess"]], "Position east or west.", "OAK-TZ2"),
        Q("Can a country change its zone?", "Yes, for practical or political reasons", [["No, never", "false-certainty"], ["Only at sea", "false-certainty"]], "Yes.", "OAK-IDL"),
        Q("What does practical mean?", "Useful in real life", [["Very old", "word-guess"], ["Very hard", "word-guess"]], "Useful.", "OAK-IDL", true)
      ]),
      lv(9, "distinguish", "why-time-sources-differ", [
        { say: "Sources give different numbers of time zones. Ideally there are 24. Oak says more than 24 because of half-hour zones.", svg: tpCards("How many zones", [["Ideal", "24"], ["In practice", "More than 24"]], ["#2f5fd0", "#c8432f"]), fact: "Ideally each zone covers 15 degrees, giving 24; the Date Line and half-hour zones add more (timeanddate, secondary).", words: [["ideal", "the perfect case"]] },
        { say: "Both are right. One counts the plan and one counts the real world. Real borders and choices bend the plan.", svg: tpChain(["The plan: 24", "Borders and choices", "The real world: more"]), predict: P("Why do the numbers differ?", ["One counts the plan, one the real world", "One source is made up"], 0, "Plan against real world."), fact: "A common misconception is that there are only 24 time zones, but some countries have half-hour zones (Oak National Academy).", words: [["real world", "how things actually are"]] },
        { say: "Facts about countries can also change with time. Kazakhstan moved in 2024 from two zones to one, UTC plus 5.", svg: tpChain(["Before 2024: two zones", "2024 change", "Now: UTC plus 5"]), fact: "In 2024 Kazakhstan moved from two time zones to one, UTC plus 5 (Oak National Academy).", words: [["change", "to become different"]] },
        { say: "So check the date of a source when you read a time zone. A map from last year may be out of date.", svg: tpCards("Check the date", [["Old map", "May be out of date"], ["New source", "Better for zones"]], ["#c8761f", "#17856b"]), fact: "Countries occasionally change their time zone for practical or political reasons (Oak National Academy).", words: [["out of date", "no longer correct"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Time zones: Kit says one source says 24 zones and another says more, so one is false.", "Is Kit right?", "No, one counts the plan and one counts real zones", [["Yes, one must be wrong", "overclaim"], ["Yes, the number changes daily", "overclaim"]], "Plan against reality.", "OAK-DIFF"),
        CL("Time zones: Lou says a country's time zone can never change.", "Is Lou right?", "No, Kazakhstan changed in 2024", [["Yes, it is fixed by law of nature", "overclaim"], ["Yes, only the Moon can change it", "overclaim"]], "It can change.", "OAK-IDL"),
        CL("Time zones: Max says an old map of zones is always still right.", "Is Max right?", "No, countries sometimes change zones", [["Yes, zones never move", "overclaim"], ["Yes, maps update themselves", "overclaim"]], "Check the date.", "OAK-IDL")
      ] } }, [
        Q("How many zones are there in the ideal plan?", "24", [["12", "number-swap"], ["60", "number-swap"]], "24.", "TAD-NUM"),
        Q("Why does Oak say there are more than 24?", "Half-hour zones exist", [["Time has sped up", "overclaim"], ["Cities make up extra", "overclaim"]], "Half-hour zones.", "OAK-DIFF"),
        Q("What did Kazakhstan do in 2024?", "Moved from two zones to one", [["Moved to three zones", "number-swap"], ["Stopped using time", "false-certainty"]], "Two to one.", "OAK-IDL"),
        Q("Which zone does Kazakhstan now use?", "UTC plus 5", [["UTC plus 2", "number-swap"], ["UTC minus 5", "time-direction"]], "Plus 5.", "OAK-IDL"),
        Q("Why check the date of a source about zones?", "Countries sometimes change their zones", [["Dates are decoration", "overclaim"], ["Zones change daily", "overclaim"]], "They can change.", "OAK-IDL"),
        Q("What does out of date mean?", "No longer correct", [["Too early", "word-guess"], ["Very bright", "word-guess"]], "No longer correct.", "OAK-IDL", true)
      ]),
      lv(10, "imagine", "crossing-the-date-line", [
        { say: "The International Date Line is 180 degrees from the Prime Meridian. It is where the date changes.", svg: gxZonesSVG("The Date Line", 0), fact: "The International Date Line is 180 degrees from the Prime Meridian and is where the date changes (Oak National Academy).", words: [["date line", "the line in the Pacific where the date changes"]] },
        { say: "Imagine flying west across the line. You jump forward one day.", svg: tpChain(["Fly west", "Cross the line", "One day later"]), predict: P("Cross the Date Line travelling west. What happens?", ["You go forward one day", "You go back one day"], 0, "Forward one day."), fact: "Travelling west across the line takes the traveller forward one day (Manitoba Education, secondary).", words: [["cross", "to go over from one side to the other"]] },
        { say: "Fly east across it and you go back one day.", svg: tpChain(["Fly east", "Cross the line", "One day earlier"]), predict: P("Cross the Date Line travelling east. What happens?", ["You go back one day", "You go forward one day"], 0, "Back one day."), fact: "Travelling east across the line takes the traveller back one day (Manitoba Education, secondary).", words: [["earlier", "before in time"]] },
        { say: "The line bends so it avoids populated places. Two islands only 3.8 kilometres apart are called Yesterday and Tomorrow.", svg: tpCards("Two islands", [["Big Diomede", "Yesterday"], ["Little Diomede", "Tomorrow"]], ["#2f5fd0", "#c8432f"]), fact: "Big and Little Diomede, 3.8 km apart, are called Yesterday and Tomorrow (Geographical magazine, secondary).", words: [["island", "land with water all round it"]] }
      ], { engine: "explain", cfg: { title: "Across the line", hint: "West forward, east back.", cases: [
        { story: "Time zones: crossing the Date Line.", slots: [
          SL("The Date Line is where the...", "date changes", [["clock stops", "word-guess"], ["sea ends", "word-guess"]], "Date changes."),
          SL("Flying west you go...", "forward one day", [["back one day", "time-direction"], ["nowhere", "time-direction"]], "Forward."),
          SL("Flying east you go...", "back one day", [["forward one day", "time-direction"], ["forward a year", "time-direction"]], "Back."),
          SL("The line is about how far from the Prime Meridian?", "180 degrees", [["18 degrees", "number-swap"], ["90 degrees", "number-swap"]], "180 degrees.")] },
        { story: "Time zones: the Diomede islands.", slots: [
          SL("The islands are called Big and Little...", "Diomede", [["Orkney", "place-swap"], ["Skye", "place-swap"]], "Diomede."),
          SL("They are about how far apart?", "3.8 km", [["380 km", "number-swap"], ["38 m", "number-swap"]], "3.8 km."),
          SL("People call them Yesterday and...", "Tomorrow", [["Today", "word-guess"], ["Never", "word-guess"]], "Tomorrow."),
          SL("The line bends to avoid...", "populated places", [["the sea", "word-guess"], ["the poles", "word-guess"]], "Populated places.")] }
      ] } }, [
        Q("How far is the International Date Line from the Prime Meridian?", "180 degrees", [["90 degrees", "number-swap"], ["15 degrees", "number-swap"]], "180 degrees.", "OAK-IDL"),
        Q("What happens at the Date Line?", "The date changes", [["The sea ends", "word-guess"], ["The clock stops", "word-guess"]], "Date changes.", "OAK-IDL"),
        Q("Travelling west across the line, what happens to the date?", "It goes forward one day", [["It goes back one day", "time-direction"], ["It stays", "time-direction"]], "Forward.", "MB-IDL"),
        Q("Travelling east across the line, what happens to the date?", "It goes back one day", [["It goes forward one day", "time-direction"], ["It goes forward a year", "time-direction"]], "Back.", "MB-IDL"),
        Q("How far apart are Big and Little Diomede?", "3.8 km", [["380 km", "number-swap"], ["38 m", "number-swap"]], "3.8 km.", "GEO-DIO"),
        Q("What does cross mean?", "To go over from one side to the other", [["To stand still", "word-guess"], ["To go round and round", "word-guess"]], "Go over.", "OAK-IDL", true)
      ]),
      lv(11, "connect", "time-longitude-turning", [
        { say: "Time zones join three ideas. The Earth turns. Longitude gives position east or west. The Prime Meridian gives zero.", svg: tpChain(["Earth turns", "Longitude", "Time zones"]), fact: "Meridians are the basis for 24 time zones, measured from the Prime Meridian at 0 degrees (Oak National Academy).", words: [["connect", "to join ideas together"]] },
        { say: "The Earth turns 15 degrees an hour. So every 15 degrees of longitude is one hour of time.", svg: tpChain(["15 degrees", "= 1 hour", "= 1 zone"]), predict: P("How many hours is 45 degrees of longitude?", ["3", "15", "45"], 0, "3."), fact: "Earth takes one hour to rotate 15 degrees (Oak National Academy).", words: [["every", "each one"]] },
        { say: "Riyadh sits at about 46 degrees east. 46 divided by 15 is about 3. That matches UTC plus 3.", svg: tpChain(["46 east", "÷ 15", "UTC plus 3"]), fact: "Riyadh is at about 46 degrees 43 minutes east (24timezones, secondary) and uses UTC plus 3 (timeanddate, secondary).", words: [["match", "to fit together"]] },
        { say: "Day and night connect too. When it is day in the UK it can be night on the other side of the Earth.", svg: gxZonesSVG("Day and night", 0), fact: "Pupils learn about time zones including day and night (National Curriculum).", words: [["opposite", "on the other side"]] }
      ], { engine: "explain", cfg: { title: "Joining the ideas", hint: "Turn, longitude, zero.", cases: [
        { story: "Time zones: what joins up?", slots: [
          SL("The Earth turns about...", "15 degrees an hour", [["1 degree an hour", "number-swap"], ["90 degrees an hour", "number-swap"]], "15."),
          SL("So 15 degrees of longitude is...", "one hour", [["one day", "number-swap"], ["one year", "number-swap"]], "One hour."),
          SL("Zero comes from the...", "Prime Meridian", [["Equator", "place-swap"], ["Date Line", "place-swap"]], "Prime Meridian."),
          SL("East gives plus and west gives...", "minus", [["plus again", "time-direction"], ["zero", "time-direction"]], "Minus.")] },
        { story: "Time zones: Riyadh as an example.", slots: [
          SL("Riyadh is about 46 degrees...", "east", [["west", "place-swap"], ["north only", "place-swap"]], "East."),
          SL("46 divided by 15 is about...", "3", [["30", "number-swap"], ["46", "number-swap"]], "3."),
          SL("Riyadh's zone is UTC...", "plus 3", [["minus 3", "time-direction"], ["plus 13", "number-swap"]], "Plus 3."),
          SL("Riyadh changes its clocks...", "never", [["every spring", "false-certainty"], ["every day", "false-certainty"]], "Never.")] }
      ] } }, [
        Q("How many degrees does Earth turn in an hour?", "15", [["1", "number-swap"], ["90", "number-swap"]], "15.", "OAK-IDL"),
        Q("What does 15 degrees of longitude equal in time?", "One hour", [["One day", "number-swap"], ["One minute", "number-swap"]], "One hour.", "NIST-GMT"),
        Q("Which line gives zero for time zones?", "The Prime Meridian", [["The Equator", "place-swap"], ["The Tropic of Cancer", "place-swap"]], "Prime Meridian.", "OAK-TZ2"),
        Q("About how many hours is 45 degrees of longitude?", "3", [["15", "calc-slip"], ["45", "calc-slip"]], "3.", "TAD-NUM"),
        Q("Which zone matches about 46 degrees east?", "UTC plus 3", [["UTC minus 3", "time-direction"], ["UTC plus 13", "number-swap"]], "Plus 3.", "TZ24-RUH"),
        Q("What does connect mean?", "To join ideas together", [["To take apart", "word-guess"], ["To forget", "word-guess"]], "Join.", "OAK-TZ2", true)
      ]),
      lv(12, "synthesise", "fixed-agreed-measured-time", [
        { say: "Some facts are fixed meanings. East of the Prime Meridian is ahead. West is behind.", svg: tpCards("Fixed meanings", [["East", "Ahead, plus"], ["West", "Behind, minus"]], ["#17856b", "#2f5fd0"]), fact: "Time zones east of the Prime Meridian are UTC plus; those west are minus (Oak National Academy).", words: [["fixed", "not changing"]] },
        { say: "Some facts are agreed. People chose Greenwich as zero in 1884. Countries choose their own clocks and daylight saving.", svg: tpChain(["1884 choice", "Greenwich zero", "Countries choose clocks"]), fact: "An 1884 conference chose a common prime meridian; countries sometimes change their zone (National Geographic Education; Oak).", words: [["agreed", "decided together by people"]] },
        { say: "Some facts are measured. Earth turns 15 degrees an hour. A full turn is 360 degrees.", svg: tpCards("Measured", [["Per hour", "15 degrees"], ["Full turn", "360 degrees"]], ["#c8432f", "#2f5fd0"]), fact: "Earth takes one hour to rotate 15 degrees (Oak National Academy).", words: [["measured", "found by using a tool"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Fixed, agreed or measured?", hint: "Which kind of fact is it?",
        bins: [{ id: "fix", label: "Fixed meaning" }, { id: "oth", label: "Agreed or measured" }],
        items: [{ id: "a", label: "East of the Prime Meridian is ahead", icon: "paper", bin: "fix" }, { id: "b", label: "West of the Prime Meridian is behind", icon: "paper", bin: "fix" }, { id: "c", label: "Greenwich was chosen as zero in 1884", icon: "pen", bin: "oth" }, { id: "d", label: "The Earth turns 15 degrees an hour", icon: "ruler", bin: "oth" }, { id: "e", label: "Kazakhstan moved to one zone in 2024", icon: "pen", bin: "oth" }, { id: "f", label: "Riyadh keeps UTC plus 3 all year", icon: "pen", bin: "oth" }] }, SORTCFG) }, [
        Q("Which of these is a fixed meaning?", "East of the Prime Meridian is ahead", [["Kazakhstan moved zones in 2024", "false-certainty"], ["The Earth turns 15 degrees an hour", "false-certainty"]], "Fixed meaning.", "OAK-DIFF"),
        Q("Which of these was agreed by people?", "Greenwich as the zero for zones", [["The direction of the Earth's turn", "false-certainty"], ["Which way is east", "false-certainty"]], "Agreed.", "NG-FLEM"),
        Q("Which of these is a measurement?", "Earth turns 15 degrees an hour", [["East is ahead", "false-certainty"], ["A zone is called UTC plus", "false-certainty"]], "Measured.", "OAK-IDL"),
        Q("Which of these can change by a country's choice?", "Its time zone", [["Which way the Earth turns", "false-certainty"], ["The number 360", "false-certainty"]], "Zone choice.", "OAK-IDL"),
        Q("Why check the date of a time zone map?", "Because zones can be changed", [["Because maps are pretty", "overclaim"], ["Because Earth stops turning", "overclaim"]], "Zones can change.", "OAK-IDL"),
        Q("What does fixed mean?", "Not changing", [["Broken", "word-guess"], ["Very old", "word-guess"]], "Not changing.", "OAK-TZ2", true)
      ])
    ]
  });
})();
