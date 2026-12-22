// Leisure in the 20th century: radio, cinema, television and holidays (1922 to 1970). 12 levels. Prefix lz.

function lzRadioSVG(cap, n) {
  let s = tpBg(cap, "#e6dfd0", "#b9a98a");
  let r = '<rect x="140" y="80" width="120" height="76" rx="12" fill="#8a5a2a" stroke="' + INK + '" stroke-width="2.6"/><circle cx="178" cy="118" r="22" fill="#d9c9a0" stroke="' + INK + '" stroke-width="2.2"/><circle cx="232" cy="104" r="7" fill="#f0b429" stroke="' + INK + '" stroke-width="2"/><circle cx="232" cy="132" r="7" fill="#f0b429" stroke="' + INK + '" stroke-width="2"/>';
  s += '<g data-seq="0/3" data-rise="8" data-ms="620">' + r + '</g>';
  if (n >= 1) s += '<g data-seq="1/3" data-rise="6" data-ms="560"><path d="M280 96Q300 120 280 144M296 84Q326 120 296 156" fill="none" stroke="' + INK + '" stroke-width="2.4"/></g>';
  if (n >= 2) s += '<g data-seq="2/3" data-rise="6" data-ms="560"><text class="svgt" x="200" y="188" text-anchor="middle" style="font-size:12px">This is 2LO calling</text></g>';
  return s + kCap(cap);
}

function lzScreenSVG(cap, n) {
  let s = tpBg(cap, "#d9dde6", "#a9afa0");
  let t = '<rect x="120" y="70" width="160" height="104" rx="14" fill="#6b4a2a" stroke="' + INK + '" stroke-width="2.6"/><rect x="134" y="82" width="104" height="80" rx="10" fill="#cfd8dc" stroke="' + INK + '" stroke-width="2.2"/><circle cx="258" cy="104" r="6" fill="#f0b429" stroke="' + INK + '" stroke-width="2"/><circle cx="258" cy="128" r="6" fill="#f0b429" stroke="' + INK + '" stroke-width="2"/>';
  s += '<g data-seq="0/3" data-rise="8" data-ms="620">' + t + '</g>';
  if (n >= 1) s += '<g data-seq="1/3" data-rise="6" data-ms="560"><path d="M160 130L186 100L212 130" fill="none" stroke="#2f5fd0" stroke-width="3"/></g>';
  if (n >= 2) s += '<g data-seq="2/3" data-rise="6" data-ms="560"><text class="svgt" x="200" y="196" text-anchor="middle" style="font-size:12px">Alexandra Palace, 1936</text></g>';
  return s + kCap(cap);
}

function lzSeasideSVG(cap, n) {
  let s = tpBg(cap, "#cfe6f2", "#e8d9a8");
  s += '<path d="M0 150Q60 140 120 150T240 150T360 150T400 150V210H0Z" fill="#4a93c0" opacity=".85"/>';
  let p = '<rect x="150" y="96" width="14" height="60" fill="#8a5a2a" stroke="' + INK + '" stroke-width="2"/><rect x="236" y="96" width="14" height="60" fill="#8a5a2a" stroke="' + INK + '" stroke-width="2"/><rect x="130" y="84" width="140" height="14" fill="#c8761f" stroke="' + INK + '" stroke-width="2.4"/>';
  s += '<g data-seq="0/3" data-rise="8" data-ms="620">' + p + '</g>';
  if (n >= 1) s += '<g data-seq="1/3" data-rise="6" data-ms="560"><path d="M60 60Q80 40 100 60" fill="none" stroke="' + INK + '" stroke-width="2.4"/><circle cx="330" cy="54" r="16" fill="#f0b429" stroke="' + INK + '" stroke-width="2.4"/></g>';
  if (n >= 2) s += '<g data-seq="2/3" data-rise="6" data-ms="560"><text class="svgt" x="200" y="196" text-anchor="middle" style="font-size:12px">A seaside pier</text></g>';
  return s + kCap(cap);
}

(function () {
  const SRC = [
    { id: "NC-Y56-HIS", text: "National Curriculum in England, history, key stage 2: a theme in British history that extends knowledge beyond 1066, such as leisure and entertainment in the 20th century, is a statutory unit (checked 22 Dec 2026).", url: "https://www.gov.uk/government/publications/national-curriculum-in-england-history-programmes-of-study" },
    { id: "GAC-ALLY", text: "Google Arts and Culture, with Alexandra Palace Television Society and the BBC: on 2 November 1936 the BBC launched the world's first high-definition television service from studios at Alexandra Palace; the Coronation of Queen Elizabeth II (2 June 1953) saw television viewing figures higher than radio for the first time (checked 22 Dec 2026).", url: "https://artsandculture.google.com/story/GgXhGoPtscXvLw" },
    { id: "OU-ALLY", text: "Open University Library, history of Alexandra Palace: on 2 November 1936 the world's first regular high-definition public television broadcast took place from the BBC studios at Alexandra Palace (checked 22 Dec 2026).", url: "https://www.open.ac.uk/library/digital-archive/exhibition/101/theme/1/page/2" },
    { id: "CAM-FIRST", text: "University of Cambridge Department of Engineering, the first night of television: the first live scheduled BBC broadcast was on 2 November 1936; in 1936 about half of households had a radio, then called a wireless; the BBC began its first wireless radio broadcast in 1922 (checked 22 Dec 2026).", url: "https://www.eng.cam.ac.uk/node/3865" },
    { id: "CAM-NOREC", text: "University of Cambridge Department of Engineering: the first official television broadcast came from Alexandra Palace on 2 November 1936 and no recordings survive (checked 22 Dec 2026).", url: "https://www.eng.cam.ac.uk/node/3740" },
    { id: "SMG-2LO", text: "Science Museum Group: on 14 November 1922 the BBC broadcast its first programme and daily transmission from London's 2LO studio began; the Marconi 1.5 kW transmitter used is in the Science Museum's Information Age gallery (checked 22 Dec 2026).", url: "https://blog.scienceandmediamuseum.org.uk/this-week-in-broadcasting-history-the-bbc-began-daily-transmissions/" },
    { id: "SM-2LO", text: "Science Museum blog, This is 2LO: on 14 November 1922 the first British Broadcasting Company transmitter, 2LO, began; radio listening changed from a specialist hobby to a national pastime (checked 22 Dec 2026).", url: "https://blog.sciencemuseum.org.uk/this-is-2lo-london-broadcasting-station-calling" },
    { id: "LM-BBC", text: "London Museum, the history of the BBC: the BBC's first radio broadcast went out on 14 November 1922 from the 2LO studio in London, which belonged to Guglielmo Marconi (checked 22 Dec 2026).", url: "https://londonmuseum.org.uk/collections/london-stories/history-of-the-bbc" },
    { id: "SMG-BBCORIGIN", text: "Science Museum Group: the BBC was founded in 1922 by a private consortium of six radio manufacturers as the British Broadcasting Company (checked 22 Dec 2026).", url: "https://blog.scienceandmediamuseum.org.uk/bbc-collection-acquisition-history-of-the-bbc/" },
    { id: "PARL-CINEMA", text: "UK Parliament, Olympic Britain: cinema-going rose by 50% between 1939 and 1942; admissions peaked in 1946 at 1.6 billion, about 33 visits for every person in the UK; in 1955 a third of households had a television and by 1970 over nine in ten; cinema admissions fell by 85% over the same period (checked 22 Dec 2026).", url: "https://webtest.parliament.uk/business/publications/research/olympic-britain/technology-and-communication/video-killed-the-cinemas-star" },
    { id: "UOL-CINEMA", text: "University of London Press, Cinemas and Cinema-Going in the UK 1945 to 1965: cinema-going peaked in 1946 with 1.6 billion recorded admissions; by 1965 admissions had fallen to 327 million (checked 22 Dec 2026).", url: "https://www.press.uchicago.edu/ucp/books/book/isbn/9781912702343" },
    { id: "BNA-CINEMA", text: "British Newspaper Archive blog: gives 1948 as the peak, with 1,650 million visits recorded in Great Britain (checked 22 Dec 2026, secondary source).", url: "https://blog.britishnewspaperarchive.co.uk/?p=19444" },
    { id: "HE-SEASIDE", text: "Historic England, teacher's notes, the seaside: railways made the seaside more accessible, together with the Bank Holiday Act of 1871; most working-class people did not get paid holidays until the Holidays with Pay Act 1938, after which 40% of workers had paid holidays, and by 1950 over 90% (checked 22 Dec 2026).", url: "https://historicengland.org.uk/content/docs/education/explorer/teacher-notes-the-seaside-doc" },
    { id: "HE-BLACKPOOL", text: "Historic England, Irreplaceable: Blackpool was the world's first working-class seaside resort (checked 22 Dec 2026).", url: "https://artsandculture.google.com/story/irreplaceable-a-history-of-england-in-100-places-travel-tourism-historic-england/rwWxeI9siJYuJA?hl=en-GB" },
    { id: "TNA-LAB31", text: "The National Archives, series LAB 31: papers on committees on holidays with pay, the Holidays with Pay Bill and Act 1938 (checked 22 Dec 2026).", url: "https://discovery.nationalarchives.gov.uk/details/r/C10146" }
  ];
  function lv(n, think, skill, lesson, doo, quiz) { return { n: n, think: think, skill: skill, lesson: lesson, do: doo, quiz: quiz }; }
  const SORTCFG = { prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first." };

  defTopic({
    id: "his-leisure", subject: "social", year: 5, strand: "Britain after 1066: leisure and entertainment", title: "Leisure in the 20th century", status: "complete", sources: SRC,
    levels: [
      lv(1, "place", "leisure-place-and-time", [
        { say: "You are at Alexandra Palace in London on 2 November 1936. The BBC is starting the world's first regular high-definition television service.", svg: lzScreenSVG("Alexandra Palace", 2), fact: "On 2 November 1936 the BBC launched the world's first high-definition television service from Alexandra Palace (Google Arts and Culture).", words: [["leisure", "free time, and what people do with it"]] },
        { say: "Leisure is what people do in their free time. In the 1900s new kinds arrived: radio, cinema, television and paid holidays.", svg: tpStrip("Years AD", 1900, 1975, [["Radio", 1922, 1975, "#2f5fd0"], ["Television", 1936, 1975, "#17856b"], ["Paid holidays", 1938, 1975, "#8a4a9e"]], [["1922", 1922], ["1936", 1936]]), predict: P("In which year did the BBC begin daily radio?", ["1922", "1936", "1946"], 0, "1922."), fact: "On 14 November 1922 the BBC broadcast its first programme and daily transmission from London's 2LO studio began.", words: [["broadcast", "to send out programmes for many people to hear or see"]] },
        { say: "Alexandra Palace is in north London. The television service began there, 14 years after the first daily radio.", svg: tpPlaces("Alexandra Palace", [["Alexandra Palace", 200, 90, "r", "#2f5fd0"], ["London", 120, 150, "l", "#17856b"]]), fact: "The world's first regular high-definition public television broadcast took place from the BBC studios at Alexandra Palace (Open University).", words: [["television", "a machine that shows moving pictures and sound sent through the air"]] },
        { say: "Find 1936 on the ribbon, between the Victorians and today.", draw: function (el) { return drawRibbon(el, { from: 1800, to: 2026, ids: ["victorians", "leisure", "today"], focus: "leisure" }); }, fact: "Television began regular broadcasts in 1936.", words: [["ribbon", "a long strip that shows time"]] }
      ], { engine: "explain", cfg: { title: "Where and when?", hint: "Look at the strip.", cases: [
        { story: "Where did regular television begin?", slots: [
          SL("The first regular high-definition television began in...", "1936", [["1963", "number-swap"], ["1636", "number-swap"]], "1936."),
          SL("It came from...", "Alexandra Palace", [["Scotland Yard", "place-swap"], ["The Tower of London", "place-swap"]], "Alexandra Palace."),
          SL("The service was run by the...", "BBC", [["Royal Navy", "person-swap"], ["Metropolitan Police", "person-swap"]], "BBC."),
          SL("The city was...", "London", [["Sydney", "place-swap"], ["York", "place-swap"]], "London.")] },
        { story: "Which came first, radio or television?", slots: [
          SL("Daily BBC radio began in...", "1922", [["1992", "number-swap"], ["1292", "number-swap"]], "1922."),
          SL("Regular television began in...", "1936", [["1639", "number-swap"], ["1963", "number-swap"]], "1936."),
          SL("So radio came...", "first", [["second", "time-direction"], ["at the same time", "time-direction"]], "Radio first."),
          SL("By about this many years...", "14", [["41", "number-swap"], ["4", "number-swap"]], "14.")] }
      ] } }, [
        Q("In which year did regular high-definition television begin?", "1936", [["1963", "number-swap"], ["1636", "number-swap"]], "1936.", "GAC-ALLY"),
        Q("On what date did the BBC television service begin?", "2 November 1936", [["2 November 1966", "number-swap"], ["2 November 1836", "time-direction"]], "2 November 1936.", "OU-ALLY"),
        Q("Where did the first television service broadcast from?", "Alexandra Palace", [["Marconi House", "place-swap"], ["Scotland Yard", "place-swap"]], "Alexandra Palace.", "OU-ALLY"),
        Q("When did daily BBC radio begin?", "14 November 1922", [["14 November 1932", "number-swap"], ["14 November 1822", "time-direction"]], "14 November 1922.", "SMG-2LO"),
        Q("Which London studio started the daily radio service?", "2LO", [["2MT", "word-guess"], ["TV1", "word-guess"]], "2LO.", "LM-BBC"),
        Q("What does leisure mean?", "Free time and what people do with it", [["A kind of police rank", "word-guess"], ["A type of ship", "word-guess"]], "Free time.", "NC-Y56-HIS", true)
      ]),
      lv(2, "observe", "before-and-after", [
        { say: "Before radio, holidays were mostly for the better off. In 1871 the Bank Holiday Act gave days off on Boxing Day, Easter Monday, Whit Monday and the first Monday in August.", svg: lzSeasideSVG("Holidays", 1), fact: "Railways made the seaside more accessible, along with the Bank Holiday Act of 1871 (Historic England).", words: [["bank holiday", "a day off work that is set by law"]] },
        { say: "On 14 November 1922 the first BBC radio programme went out from London.", svg: lzRadioSVG("Radio, 1922", 2), predict: P("What did people listen to?", ["A radio", "A television", "A film"], 0, "A radio."), fact: "Radio listening changed from a specialist hobby to a national pastime (Science Museum).", words: [["wireless", "an old name for radio"]] },
        { say: "By 1936 about half of households had a radio. Then the BBC started a television service.", svg: tpBars("Households in 1936", [["With a radio, about", 50, "#2f5fd0"]], 100, "%"), fact: "In 1936 about half of households had a radio, then called a wireless (University of Cambridge).", words: [["household", "the people who live in one home"]] },
        { say: "In 1938 the Holidays with Pay Act helped workers get paid holidays. After it, 40% of workers had paid holidays.", svg: tpBars("Paid holidays, after 1938", [["Workers with paid holidays", 40, "#8a4a9e"]], 100, "%"), fact: "Most working-class people did not get paid holidays until the Holidays with Pay Act 1938, which meant 40% of workers (Historic England).", words: [["paid holiday", "time off work while you still get your wages"]] },
        { say: "Cinema was very popular in the 1930s and 1940s. Many people went to the pictures every week.", svg: tpCards("Going to the pictures", [["Cinema", "Popular in|the 1930s"], ["Wartime", "Rose by 50%|1939 to 1942"]]), fact: "Cinema-going rose by 50% between 1939 and 1942 (UK Parliament).", words: [["cinema", "a place where people watch films on a big screen"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Earlier or later?", hint: "Was it before 1936, or from 1936 on?",
        bins: [{ id: "bef", label: "Before 1936" }, { id: "aft", label: "1936 or after" }],
        items: [{ id: "bank", label: "Bank Holiday Act, 1871", icon: "paper", bin: "bef" }, { id: "radio", label: "First daily BBC radio, 1922", icon: "waves", bin: "bef" }, { id: "tv", label: "Regular television begins, 1936", icon: "block", bin: "aft" }, { id: "pay", label: "Holidays with Pay Act, 1938", icon: "pen", bin: "aft" }, { id: "peak", label: "Cinema admissions peak, 1946", icon: "beads", bin: "aft" }, { id: "corn", label: "Coronation on television, 1953", icon: "ruler", bin: "aft" }] }, SORTCFG) }, [
        Q("In which year was the Bank Holiday Act?", "1871", [["1817", "number-swap"], ["1971", "number-swap"]], "1871.", "HE-SEASIDE"),
        Q("About what share of households had a radio in 1936?", "About half", [["About one in a hundred", "number-swap"], ["Nearly all", "number-swap"]], "About half.", "CAM-FIRST"),
        Q("What did the Holidays with Pay Act 1938 help workers get?", "Paid holidays", [["Free trains", "false-certainty"], ["A shorter school day", "false-certainty"]], "Paid holidays.", "HE-SEASIDE"),
        Q("What share of workers had paid holidays after 1938?", "40%", [["4%", "number-swap"], ["90%", "number-swap"]], "40%.", "HE-SEASIDE"),
        Q("By how much did cinema-going rise between 1939 and 1942?", "50%", [["5%", "number-swap"], ["500%", "number-swap"]], "50%.", "PARL-CINEMA"),
        Q("What does cinema mean?", "A place where people watch films", [["A kind of radio", "word-guess"], ["A seaside pier", "word-guess"]], "Where people watch films.", "PARL-CINEMA", true)
      ]),
      lv(3, "infer", "how-radio-spread", [
        { say: "The first BBC was not owned by the government. It was founded in 1922 by a group of radio makers as the British Broadcasting Company.", svg: tpChain(["1922: radio makers", "British Broadcasting Company", "Daily radio"]), fact: "The BBC was founded in 1922 by a private consortium of six radio manufacturers as the British Broadcasting Company (Science Museum Group).", words: [["company", "a business"]] },
        { say: "The first daily programme came from 2LO, a London studio that belonged to Marconi, in November 1922.", svg: lzRadioSVG("2LO", 2), predict: P("Whose studio was 2LO?", ["Marconi's", "Peel's", "Fry's"], 0, "Marconi's."), fact: "The BBC's first radio broadcast went out from the 2LO studio in London, which belonged to Guglielmo Marconi (London Museum).", words: [["studio", "a room where programmes are made"]] },
        { say: "Why did it spread? Radio let anyone with a set listen at home, so free time could be spent in the living room.", svg: tpChain(["A set at home", "Programmes sent out", "Many listen together"]), fact: "Radio listening changed from a specialist hobby to a national pastime.", words: [["pastime", "something done for fun in free time"]] },
        { say: "By 1936 about half of households had a radio, so television arrived into homes that already knew broadcasting.", svg: tpChain(["1922: radio", "1936: half of homes", "1936: television"]), predict: P("What came next after radio?", ["Television", "Steam trains", "The telephone box"], 0, "Television."), fact: "In 1936 about half of households had a radio, and the BBC began its first wireless radio broadcast in 1922 (University of Cambridge).", words: [["spread", "to reach more and more people"]] }
      ], { engine: "predict", cfg: { title: "How radio spread", beats: [
        { say: "A group of radio makers sets up a company.", svg: tpChain(["1922", "?"]), reveal: tpChain(["1922", "A company of radio makers", "Daily radio"]), predict: P("What was it called?", ["The British Broadcasting Company", "The Metropolitan Police", "The Great Exhibition"], 0, "The British Broadcasting Company.") },
        { say: "Daily programmes begin from London.", svg: tpChain(["14 November 1922", "?"]), reveal: tpChain(["14 November 1922", "2LO studio", "First daily programmes"]), predict: P("Which studio?", ["2LO", "Scotland Yard", "Newgate"], 0, "2LO.") },
        { say: "Radio is in about half of homes by 1936.", svg: tpChain(["1936", "?"]), reveal: tpChain(["1936", "About half of homes", "Television follows"]), predict: P("What service began that year?", ["Regular television", "Daily radio", "Penny post"], 0, "Regular television.") }
      ] } }, [
        Q("What was the BBC first called in 1922?", "The British Broadcasting Company", [["The British Broadcasting Corporation", "word-guess"], ["The British Bank Company", "word-guess"]], "The British Broadcasting Company.", "SMG-BBCORIGIN"),
        Q("Who founded the first BBC?", "A group of radio makers", [["The police", "person-swap"], ["A queen", "person-swap"]], "Radio makers.", "SMG-BBCORIGIN"),
        Q("Whose studio was 2LO?", "Marconi's", [["Baird's", "person-swap"], ["Peel's", "person-swap"]], "Marconi's.", "LM-BBC"),
        Q("What did radio change from, according to the Science Museum?", "A specialist hobby into a national pastime", [["A national pastime into a hobby", "time-direction"], ["A school lesson into a game", "false-certainty"]], "Hobby to pastime.", "SM-2LO"),
        Q("About how many households had a radio in 1936?", "About half", [["About one in ten", "number-swap"], ["Almost all", "number-swap"]], "About half.", "CAM-FIRST"),
        Q("What is a pastime?", "Something done for fun in free time", [["A kind of law", "word-guess"], ["A police rank", "word-guess"]], "Something for fun.", "SM-2LO", true)
      ]),
      lv(4, "evidence", "check-the-leisure-claims", [
        { say: "Claim one: the BBC began as part of the government. The Science Museum says it began as a private company of radio makers.", svg: tpCards("Claim one", [["Claim", "Government|owned it"], ["Evidence", "A company of|radio makers"]], ["#8a8f98", "#2f5fd0"]), fact: "The BBC was founded in 1922 by a private consortium of six radio manufacturers.", words: [["consortium", "a group of companies working together"]] },
        { say: "Claim two: the first television programme was recorded and still survives. The University of Cambridge says no recordings survive.", svg: tpCards("Claim two", [["Claim", "We can watch|it today"], ["Evidence", "No recordings|survive"]], ["#8a8f98", "#c8432f"]), predict: P("Does a recording of the first broadcast survive?", ["No", "Yes"], 0, "No."), fact: "The very first official broadcast came from Alexandra Palace on 2 November 1936 but there are no surviving recordings.", words: [["recording", "a copy of sound or pictures that can be played again"]] },
        { say: "Claim three: everyone had a television in 1936. In 1955 a third of households had one.", svg: tpBars("Households with television", [["1955", 33, "#17856b"], ["1970, over", 90, "#2f5fd0"]], 100, "%"), fact: "In 1955 a third of households had a television; by 1970, over nine in ten owned one (UK Parliament).", words: [["owned", "had as your own"]] },
        { say: "Claim four: paid holidays began with the 1938 Act for everyone at once. After 1938 it was 40% of workers, and by 1950 over 90%.", svg: tpBars("Paid holidays", [["After 1938", 40, "#8a4a9e"], ["By 1950, over", 90, "#17856b"]], 100, "%"), fact: "After the Holidays with Pay Act 1938 40% of workers had paid holidays, and by 1950 over 90% (Historic England).", words: [["workforce", "all the people who work"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Zain says: Everyone had a television when it started in 1936.", "Is Zain right?", "No, in 1955 only a third of households had one", [["Yes, every home had one", "overclaim"], ["Yes, but only in Wales", "overclaim"]], "A third in 1955.", "PARL-CINEMA"),
        CL("Mia says: We can watch the first 1936 broadcast today.", "Is Mia right?", "No, no recordings of it survive", [["Yes, on the BBC archive", "overclaim"], ["Yes, in colour", "overclaim"]], "No recordings survive.", "CAM-NOREC"),
        CL("Omar says: The BBC was set up by the government in 1922.", "Is Omar right?", "No, it began as a company of radio makers", [["Yes, by the Prime Minister", "person-swap"], ["Yes, by the king", "person-swap"]], "A private company.", "SMG-BBCORIGIN")
      ] } }, [
        Q("Who founded the BBC in 1922?", "Six radio manufacturers", [["The government", "person-swap"], ["The police", "person-swap"]], "Radio manufacturers.", "SMG-BBCORIGIN"),
        Q("Do recordings of the first 1936 broadcast survive?", "No", [["Yes, all of it", "overclaim"], ["Yes, in colour", "overclaim"]], "No.", "CAM-NOREC"),
        Q("What share of households had a television in 1955?", "A third", [["Nine in ten", "number-swap"], ["One in a hundred", "number-swap"]], "A third.", "PARL-CINEMA"),
        Q("What share had one by 1970?", "Over nine in ten", [["About one in ten", "number-swap"], ["Exactly half", "number-swap"]], "Over nine in ten.", "PARL-CINEMA"),
        Q("What share of workers had paid holidays by 1950?", "Over 90%", [["About 9%", "number-swap"], ["About 40%", "number-swap"]], "Over 90%.", "HE-SEASIDE"),
        Q("What is a recording?", "A copy that can be played again", [["A seaside pier", "word-guess"], ["A type of law", "word-guess"]], "A copy that plays again.", "CAM-NOREC", true)
      ]),
      lv(5, "explain", "how-television-began", [
        { say: "On 2 November 1936 the BBC launched the world's first high-definition television service from Alexandra Palace.", svg: lzScreenSVG("Launch day", 2), fact: "The BBC launched the world's first high-definition television service on 2 November 1936.", words: [["high-definition", "a clear picture with a lot of detail"]] },
        { say: "Two companies raced to bring television to the world. The launch began with a variety programme, bringing popular entertainment live to many people.", svg: tpChain(["Two companies race", "2 November 1936", "A variety show, live"]), predict: P("What kind of programme opened it?", ["A variety programme", "A cookery show", "A film"], 0, "Variety."), fact: "After the formal speeches television was ready to launch with a variety programme, bringing popular entertainment live to mass audiences.", words: [["live", "shown as it happens"]] },
        { say: "In 1953 the coronation of Queen Elizabeth II saw television viewing figures higher than radio for the first time.", svg: tpChain(["1953", "Coronation on television", "More viewers than radio"]), predict: P("What was higher than radio in 1953?", ["Television viewing", "Cinema admissions", "Holiday bookings"], 0, "Television viewing."), fact: "The Coronation of Queen Elizabeth II saw viewing figures for television higher than radio for the first time.", words: [["viewing figures", "the number of people watching"]] }
      ], { engine: "explain", cfg: { title: "How television began", hint: "Follow the dates.", cases: [
        { story: "How did television start?", slots: [
          SL("The service began on...", "2 November 1936", [["2 November 1963", "number-swap"], ["2 November 1836", "number-swap"]], "2 November 1936."),
          SL("It came from...", "Alexandra Palace", [["Marconi House", "place-swap"], ["Hyde Park", "place-swap"]], "Alexandra Palace."),
          SL("The first programme was a...", "variety programme", [["news bulletin", "word-guess"], ["film", "word-guess"]], "Variety."),
          SL("It was shown...", "live", [["only as a recording", "false-certainty"], ["only at cinemas", "false-certainty"]], "Live.")] },
        { story: "When did television overtake radio for one big event?", slots: [
          SL("The big event was the...", "Coronation of Queen Elizabeth II", [["Great Exhibition", "word-guess"], ["Gunpowder Plot", "word-guess"]], "The coronation."),
          SL("It was in...", "1953", [["1935", "number-swap"], ["1593", "number-swap"]], "1953."),
          SL("Television viewing was...", "higher than radio", [["lower than radio", "time-direction"], ["the same as radio", "time-direction"]], "Higher."),
          SL("This was the...", "first time", [["last time", "time-direction"], ["tenth time", "number-swap"]], "First time.")] }
      ] } }, [
        Q("What was the opening programme on 2 November 1936?", "A variety programme", [["A cookery show", "word-guess"], ["A football match", "word-guess"]], "Variety.", "GAC-ALLY"),
        Q("Which organisation launched the television service?", "The BBC", [["The Met", "person-swap"], ["The Science Museum", "person-swap"]], "The BBC.", "GAC-ALLY"),
        Q("In which year did television viewing first beat radio for an event?", "1953", [["1935", "number-swap"], ["1593", "number-swap"]], "1953.", "GAC-ALLY"),
        Q("Which coronation was that?", "Queen Elizabeth II's", [["Queen Victoria's", "person-swap"], ["King John's", "person-swap"]], "Elizabeth II.", "GAC-ALLY"),
        Q("What does live mean on television?", "Shown as it happens", [["Shown a year later", "word-guess"], ["Drawn by hand", "word-guess"]], "As it happens.", "GAC-ALLY"),
        Q("What is a viewing figure?", "The number of people watching", [["A kind of picture frame", "word-guess"], ["A police number", "word-guess"]], "How many watch.", "GAC-ALLY", true)
      ]),
      lv(6, "compare", "cinema-and-television-numbers", [
        { say: "In 1946 cinema admissions reached 1.6 billion, the peak. That is about 33 visits for every person in the UK that year.", svg: tpBars("Cinema admissions", [["1946", 1600, "#2f5fd0"], ["1965", 327, "#c8432f"]], 1700, "million"), fact: "Audiences peaked in 1946 with 1.6 billion admissions, about every person in the UK going 33 times (UK Parliament).", words: [["admissions", "tickets sold to get in"]] },
        { say: "By 1965 admissions had fallen to 327 million. The cinema had lost a lot of its audience.", svg: tpBars("Cinema admissions, million", [["Peak, 1946", 1600, "#2f5fd0"], ["1965", 327, "#c8432f"]], 1700, ""), fact: "By 1965 admissions had plummeted to 327 million (University of London Press).", words: [["fall", "to go down"]] },
        { say: "Why? Television spread. In 1955 a third of homes had one. By 1970 it was over nine in ten.", svg: tpBars("Homes with television", [["1955", 33, "#17856b"], ["1970, over", 90, "#2f5fd0"]], 100, "%"), predict: P("What happened to homes with television?", ["The share grew", "The share fell", "It stayed the same"], 0, "It grew."), fact: "In 1955 a third of households had a television; by 1970, over nine in ten.", words: [["share", "a part of a whole"]] },
        { say: "Cinema admissions fell by 85% over the same period.", svg: tpBars("Fall in cinema admissions", [["By 1970, about", 85, "#c8432f"]], 100, "%"), fact: "The cinema could not compete, and admissions fell by 85% over the same period (UK Parliament).", words: [["compete", "to try to win against others"]] }
      ], { engine: "explain", cfg: { title: "Leisure in numbers", hint: "Use the bars.", cases: [
        { story: "How popular was the cinema at its peak?", slots: [
          SL("The peak year was...", "1946", [["1964", "number-swap"], ["1496", "number-swap"]], "1946."),
          SL("Admissions were about...", "1.6 billion", [["16 million", "number-swap"], ["160 thousand", "number-swap"]], "1.6 billion."),
          SL("That is about this many visits each...", "33", [["3", "number-swap"], ["330", "number-swap"]], "33."),
          SL("By 1965 admissions were...", "327 million", [["32 million", "number-swap"], ["3.2 billion", "number-swap"]], "327 million.")] },
        { story: "How fast did television spread?", slots: [
          SL("In 1955 homes with television were...", "a third", [["nine in ten", "number-swap"], ["one in a hundred", "number-swap"]], "A third."),
          SL("By 1970 it was...", "over nine in ten", [["one in ten", "number-swap"], ["a third", "number-swap"]], "Over nine in ten."),
          SL("Over the same time cinema admissions fell by...", "85%", [["8.5%", "number-swap"], ["850%", "number-swap"]], "85%."),
          SL("So as television grew, cinema...", "lost audience", [["gained audience", "time-direction"], ["stayed the same", "time-direction"]], "Lost audience.")] }
      ] } }, [
        Q("What was the cinema's peak year according to UK Parliament?", "1946", [["1964", "number-swap"], ["1496", "number-swap"]], "1946.", "PARL-CINEMA"),
        Q("About how many admissions at the peak?", "1.6 billion", [["16 million", "number-swap"], ["160 thousand", "number-swap"]], "1.6 billion.", "PARL-CINEMA"),
        Q("About how many visits per person in the UK that year?", "33", [["3", "number-swap"], ["330", "number-swap"]], "33.", "PARL-CINEMA"),
        Q("How many admissions were there by 1965?", "327 million", [["32 million", "number-swap"], ["3.2 billion", "number-swap"]], "327 million.", "UOL-CINEMA"),
        Q("By how much did admissions fall as television spread?", "85%", [["8.5%", "number-swap"], ["850%", "number-swap"]], "85%.", "PARL-CINEMA"),
        Q("What are admissions?", "Tickets sold to get in", [["Types of film", "word-guess"], ["Kinds of radio", "word-guess"]], "Tickets sold.", "PARL-CINEMA", true)
      ]),
      lv(7, "calculate", "leisure-sums", [
        { say: "Daily radio began in 1922 and regular television in 1936. 1936 minus 1922 is 14 years.", svg: tpChain(["1922", "14 years", "1936"]), predict: P("What is 1936 minus 1922?", ["14", "24", "4"], 0, "14."), fact: "Daily BBC radio began in 1922 and regular television in 1936.", words: [["subtract", "to take one number away from another"]] },
        { say: "Cinema admissions fell from 1,600 million in 1946 to 327 million in 1965. 1,600 minus 327 is 1,273 million.", svg: tpBars("Fall, million", [["1946", 1600, "#2f5fd0"], ["1965", 327, "#c8432f"]], 1700, ""), predict: P("What is 1,600 minus 327?", ["1,273", "1,373", "1,173"], 0, "1,273."), fact: "Admissions peaked at 1.6 billion in 1946 and were 327 million in 1965.", words: [["difference", "how much bigger one number is than another"]] },
        { say: "Television in homes grew from a third in 1955 to over nine in ten in 1970. 1970 minus 1955 is 15 years.", svg: tpChain(["1955", "15 years", "1970"]), predict: P("What is 1970 minus 1955?", ["15", "25", "5"], 0, "15."), fact: "In 1955 a third of households had a television; by 1970 over nine in ten.", words: [["decade", "ten years"]] },
        { say: "Paid holidays reached 40% of workers after 1938 and over 90% by 1950. 90 minus 40 is 50 percentage points.", svg: tpBars("Paid holidays", [["After 1938", 40, "#8a4a9e"], ["By 1950, over", 90, "#17856b"]], 100, "%"), predict: P("What is 90 minus 40?", ["50", "60", "130"], 0, "50."), fact: "After 1938 40% had paid holidays; by 1950 over 90%.", words: [["percentage point", "one step on a percentage scale"]] },
        { say: "A cinema ticket sold 33 times for each person: 33 visits. If 3 people each went 33 times that is 3 times 33, which is 99 visits.", svg: tpChain(["33 visits each", "3 people", "99 visits"]), predict: P("What is 3 times 33?", ["99", "36", "66"], 0, "99."), fact: "At the 1946 peak every person in the UK went to the pictures about 33 times.", words: [["multiply", "to add the same number again and again"]] }
      ], { engine: "predict", cfg: { title: "Leisure sums", beats: [
        { say: "Radio to television.", svg: tpChain(["1922 to 1936", "?"]), reveal: tpChain(["1922 to 1936", "14 years"]), predict: P("How many years?", ["14", "24", "4"], 0, "14.") },
        { say: "Cinema falls.", svg: tpChain(["1,600 to 327", "?"]), reveal: tpChain(["1,600 to 327", "1,273 million fewer"]), predict: P("How many million fewer?", ["1,273", "1,373", "1,173"], 0, "1,273.") },
        { say: "Paid holidays grow.", svg: tpChain(["40% to over 90%", "?"]), reveal: tpChain(["40% to over 90%", "About 50 points"]), predict: P("How many points?", ["50", "60", "130"], 0, "50.") }
      ] } }, [
        Q("What is 1936 minus 1922?", "14", [["24", "calc-slip"], ["4", "calc-slip"]], "14.", "SMG-2LO"),
        Q("What is 1,600 minus 327?", "1,273", [["1,373", "calc-slip"], ["1,173", "calc-slip"]], "1,273.", "UOL-CINEMA"),
        Q("What is 1970 minus 1955?", "15", [["25", "calc-slip"], ["5", "calc-slip"]], "15.", "PARL-CINEMA"),
        Q("What is 90 minus 40?", "50", [["60", "calc-slip"], ["130", "calc-slip"]], "50.", "HE-SEASIDE"),
        Q("What is 3 times 33?", "99", [["36", "calc-slip"], ["66", "calc-slip"]], "99.", "PARL-CINEMA"),
        Q("What is a decade?", "Ten years", [["One hundred years", "word-guess"], ["One year", "word-guess"]], "Ten years.", "PARL-CINEMA", true)
      ]),
      lv(8, "interpret", "paid-holidays", [
        { say: "Before 1938 most working people had few paid days off. The Holidays with Pay Act 1938 was the result of a campaign that took about twenty years.", svg: lzSeasideSVG("Holidays with pay", 1), fact: "Most working-class people didn't get paid holidays until the Holidays with Pay Act 1938 (Historic England).", words: [["campaign", "a long effort to bring about a change"]] },
        { say: "The seaside was already popular. Railways and the Bank Holiday Act of 1871 helped, and Blackpool was the world's first working-class seaside resort.", svg: tpChain(["1871 Bank Holidays", "Railways to the sea", "Blackpool resort"]), predict: P("Which resort was the first for working people?", ["Blackpool", "Windsor", "Hastings"], 0, "Blackpool."), fact: "Blackpool was the world's first working-class seaside resort (Historic England).", words: [["resort", "a place people go for a holiday"]] },
        { say: "After 1938 more workers could go. By 1950 over 90% of the workforce had paid holidays.", svg: tpBars("Paid holidays", [["After 1938", 40, "#8a4a9e"], ["By 1950, over", 90, "#17856b"]], 100, "%"), fact: "By 1950 paid holidays had been granted to over 90% of the workforce.", words: [["workforce", "all the people who work"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Before or after paid holidays?", hint: "Which came before the 1938 Act and which came after?",
        bins: [{ id: "bef", label: "Helped before 1938" }, { id: "aft", label: "Came with or after 1938" }],
        items: [{ id: "rail", label: "Railways made the seaside easier to reach", icon: "waves", bin: "bef" }, { id: "bank", label: "Bank holidays from 1871", icon: "paper", bin: "bef" }, { id: "blk", label: "Blackpool as a working-class resort", icon: "home", bin: "bef" }, { id: "act", label: "The Holidays with Pay Act 1938", icon: "pen", bin: "aft" }, { id: "forty", label: "40% of workers with paid holidays", icon: "ruler", bin: "aft" }, { id: "nine", label: "Over 90% with paid holidays by 1950", icon: "beads", bin: "aft" }] }, SORTCFG) }, [
        Q("When was the Holidays with Pay Act?", "1938", [["1983", "number-swap"], ["1388", "number-swap"]], "1938.", "HE-SEASIDE"),
        Q("What helped the seaside become popular before 1938?", "Railways and bank holidays", [["Television and radio", "time-direction"], ["Cinema and cars only", "false-certainty"]], "Railways and bank holidays.", "HE-SEASIDE"),
        Q("Which resort was the world's first working-class seaside resort?", "Blackpool", [["Windsor", "place-swap"], ["Hastings", "place-swap"]], "Blackpool.", "HE-BLACKPOOL"),
        Q("What share of the workforce had paid holidays by 1950?", "Over 90%", [["About 9%", "number-swap"], ["About 40%", "number-swap"]], "Over 90%.", "HE-SEASIDE"),
        Q("Where are papers on the 1938 Act kept?", "The National Archives", [["The Science Museum", "place-swap"], ["The Tower of London", "place-swap"]], "The National Archives.", "TNA-LAB31"),
        Q("What does campaign mean?", "A long effort to bring about a change", [["A type of beach", "word-guess"], ["A kind of film", "word-guess"]], "A long effort for change.", "HE-SEASIDE", true)
      ]),
      lv(9, "distinguish", "when-sources-differ", [
        { say: "Sources can differ. UK Parliament and the University of London Press give 1946 as the cinema peak. A British Newspaper Archive article gives 1948.", svg: tpCards("Cinema peak", [["UK Parliament", "1946"], ["Newspaper Archive", "1948"]], ["#2f5fd0", "#c8761f"]), predict: P("Do all sources give the same peak year?", ["No", "Yes"], 0, "No."), fact: "Parliament gives 1946 and 1.6 billion; the British Newspaper Archive gives 1948 and 1,650 million.", words: [["source", "where information comes from"]] },
        { say: "Radio dates also need care. The company was founded in 1922, but its first programme went out on 14 November 1922. Founding and first broadcast are different events.", svg: tpChain(["1922: company founded", "14 November 1922: first programme"]), fact: "On 14 November 1922 the BBC broadcast its first programme and daily transmission began (Science Museum Group).", words: [["founded", "set up"]] },
        { say: "Some evidence is missing. No recording survives from the first television night, so we rely on other records.", svg: tpChain(["No recording", "Other records", "We still know the date"]), fact: "The first official broadcast came from Alexandra Palace on 2 November 1936 but there are no surviving recordings.", words: [["evidence", "facts that help show something is true"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Ben says: Every source gives 1946 as the cinema peak.", "Is Ben right?", "No, one source gives 1948", [["Yes, all of them", "overclaim"], ["Yes, 1936", "number-swap"]], "1948 is also given.", "BNA-CINEMA"),
        CL("Isla says: The first radio programme went out on the day the BBC was founded.", "Is Isla right?", "No, the first programme went out on 14 November 1922", [["Yes, on the same day", "overclaim"], ["Yes, in 1936", "number-swap"]], "First programme: 14 November 1922.", "SMG-2LO"),
        CL("Jude says: We have a film of the first television broadcast.", "Is Jude right?", "No, no recordings of it survive", [["Yes, in the BBC museum", "overclaim"], ["Yes, in colour", "overclaim"]], "None survive.", "CAM-NOREC")
      ] } }, [
        Q("Which year does UK Parliament give for the cinema peak?", "1946", [["1964", "number-swap"], ["1496", "number-swap"]], "1946.", "PARL-CINEMA"),
        Q("Which year does the British Newspaper Archive article give?", "1948", [["1984", "number-swap"], ["1498", "number-swap"]], "1948.", "BNA-CINEMA"),
        Q("What number of visits does the newspaper article give for its peak?", "1,650 million", [["165 million", "number-swap"], ["16,500 million", "number-swap"]], "1,650 million.", "BNA-CINEMA"),
        Q("When did daily BBC programmes begin?", "14 November 1922", [["14 November 1932", "number-swap"], ["14 May 1922", "number-swap"]], "14 November 1922.", "SMG-2LO"),
        Q("What does it mean when two sources give different years?", "They may count in different ways", [["One is always lying", "overclaim"], ["Years change by themselves", "overclaim"]], "Different counting.", "BNA-CINEMA"),
        Q("What is evidence?", "Facts that help show something is true", [["A type of film", "word-guess"], ["A seaside pier", "word-guess"]], "Facts that show truth.", "CAM-NOREC", true)
      ]),
      lv(10, "imagine", "an-evening-at-home-or-out", [
        { say: "Imagine an evening in 1946. Many people went out to the pictures. At the peak that was about 33 visits for each person in the UK that year.", svg: tpCards("1946", [["Going out", "The pictures"], ["Visits", "About 33|each"]]), fact: "Audiences peaked in 1946, equal to every person going to the pictures 33 times (UK Parliament).", words: [["audience", "the people who watch or listen"]] },
        { say: "Now imagine an evening in 1970. Over nine in ten homes had a television, so many people stayed in.", svg: tpCards("1970", [["Staying in", "Television"], ["Homes", "Over 9 in 10"]], ["#17856b", "#2f5fd0"]), predict: P("Where did more people spend the evening in 1970?", ["At home with television", "At the cinema", "On a pier"], 0, "At home."), fact: "By 1970 over nine in ten households owned a television.", words: [["evening", "the time after the day, before bed"]] },
        { say: "Radio sat in between. By 1936 about half of homes had one, so radio was the first leisure to come into the living room.", svg: tpChain(["1922: radio", "1936: half of homes", "Television joins it"]), fact: "In 1936 about half of households had a radio.", words: [["living room", "the room in a house where a family sits"]] },
        { say: "Paid holidays added another choice: a week at the seaside, which was not possible for most workers before 1938.", svg: lzSeasideSVG("A week away", 2), fact: "Most working-class people did not get paid holidays until the Holidays with Pay Act 1938.", words: [["choice", "picking one thing from several"]] }
      ], { engine: "explain", cfg: { title: "An evening and a week", hint: "Use what you learned.", cases: [
        { story: "How did evenings change from 1946 to 1970?", slots: [
          SL("In 1946 many people went to the...", "cinema", [["seaside", "word-guess"], ["Tower", "place-swap"]], "Cinema."),
          SL("By 1970 over nine in ten homes had a...", "television", [["pier", "word-guess"], ["castle", "word-guess"]], "Television."),
          SL("So cinema admissions...", "fell", [["rose", "time-direction"], ["stayed equal", "time-direction"]], "Fell."),
          SL("The fall was about...", "85%", [["8%", "number-swap"], ["850%", "number-swap"]], "85%.")] },
        { story: "What did paid holidays change?", slots: [
          SL("The Act was passed in...", "1938", [["1983", "number-swap"], ["1388", "number-swap"]], "1938."),
          SL("It helped workers take...", "paid holidays", [["longer school days", "false-certainty"], ["more taxes", "false-certainty"]], "Paid holidays."),
          SL("By 1950 over this share had them...", "90%", [["9%", "number-swap"], ["4%", "number-swap"]], "90%."),
          SL("A place for a break could be the...", "seaside", [["Tower of London", "place-swap"], ["Newgate", "place-swap"]], "Seaside.")] }
      ] } }, [
        Q("What did many people go to in 1946?", "The cinema", [["A coronation", "false-certainty"], ["A castle siege", "false-certainty"]], "The cinema.", "PARL-CINEMA"),
        Q("What did over nine in ten homes have by 1970?", "A television", [["A castle", "false-certainty"], ["A steam engine", "false-certainty"]], "A television.", "PARL-CINEMA"),
        Q("What share of homes had a radio by 1936?", "About half", [["About one in ten", "number-swap"], ["Almost all", "number-swap"]], "About half.", "CAM-FIRST"),
        Q("What did the 1938 Act make possible for more workers?", "Paid holidays", [["A shorter week for everyone", "false-certainty"], ["Free cinema tickets", "false-certainty"]], "Paid holidays.", "HE-SEASIDE"),
        Q("By how much did cinema admissions fall as television spread?", "85%", [["8.5%", "number-swap"], ["850%", "number-swap"]], "85%.", "PARL-CINEMA"),
        Q("What is an audience?", "The people who watch or listen", [["A kind of ticket", "word-guess"], ["A type of building", "word-guess"]], "People who watch or listen.", "PARL-CINEMA", true)
      ]),
      lv(11, "connect", "one-leisure-leads-to-another", [
        { say: "Leisure changed step by step. First came radio, in 1922.", svg: tpChain(["1922: daily radio", "?"]), fact: "On 14 November 1922 daily BBC radio began from London's 2LO studio.", words: [["step by step", "one stage after another"]] },
        { say: "Radio was in about half of homes by 1936, when television began from Alexandra Palace.", svg: tpChain(["1936: half of homes have radio", "1936: television begins"]), predict: P("What began in 1936?", ["Regular television", "Daily radio", "Bank holidays"], 0, "Regular television."), fact: "In 1936 about half of households had a radio, and television began on 2 November.", words: [["begin", "to start"]] },
        { say: "In 1938 paid holidays grew. In 1946 cinema peaked. In 1953 television viewing beat radio for the coronation.", svg: tpChain(["1938: paid holidays", "1946: cinema peak", "1953: television beats radio"]), predict: P("Which came first?", ["Paid holidays law", "Cinema peak", "Coronation on television"], 0, "1938."), fact: "Holidays with Pay Act 1938; cinema peak 1946; Coronation of Queen Elizabeth II in 1953.", words: [["in order", "one after another by date"]] },
        { say: "As television spread, cinema lost audience. Leisure moved from big public places into the home.", svg: tpChain(["Television spreads", "Cinema loses audience", "More leisure at home"]), fact: "The cinema could not compete, and admissions fell by 85% as television spread (UK Parliament).", words: [["home", "where you live"]] }
      ], { engine: "predict", cfg: { title: "How leisure changed", beats: [
        { say: "Radio comes first.", svg: tpChain(["1922", "?"]), reveal: tpChain(["1922", "Daily radio", "Listening at home"]), predict: P("Where did people listen?", ["At home", "On a pier", "At a castle"], 0, "At home.") },
        { say: "Television follows.", svg: tpChain(["1936", "?"]), reveal: tpChain(["1936", "Alexandra Palace", "First regular television"]), predict: P("Where did it begin?", ["Alexandra Palace", "Marconi House", "Hyde Park"], 0, "Alexandra Palace.") },
        { say: "Cinema is hit.", svg: tpChain(["1946 to 1970", "?"]), reveal: tpChain(["1946 to 1970", "Television spreads", "Admissions fall by 85%"]), predict: P("What happened to admissions?", ["They fell a lot", "They rose a lot", "They stayed the same"], 0, "They fell.") }
      ] } }, [
        Q("What came first, radio or television?", "Radio", [["Television", "time-direction"], ["They began on the same day", "time-direction"]], "Radio.", "SMG-2LO"),
        Q("In which year did television beat radio in viewing for the coronation?", "1953", [["1935", "number-swap"], ["1593", "number-swap"]], "1953.", "GAC-ALLY"),
        Q("In which year did cinema admissions peak, according to Parliament?", "1946", [["1964", "number-swap"], ["1496", "number-swap"]], "1946.", "PARL-CINEMA"),
        Q("What happened to cinema as television spread?", "It lost audience", [["It gained audience", "time-direction"], ["It closed on one day", "overclaim"]], "It lost audience.", "PARL-CINEMA"),
        Q("What law came in 1938?", "The Holidays with Pay Act", [["The Bank Holiday Act", "time-direction"], ["Peel's Police Act", "time-direction"]], "Holidays with Pay Act.", "HE-SEASIDE"),
        Q("What does in order mean?", "One after another by date", [["All at once", "word-guess"], ["Mixed up", "word-guess"]], "One after another.", "PARL-CINEMA", true)
      ]),
      lv(12, "synthesise", "recorded-or-debated", [
        { say: "Some things are well recorded. The BBC began daily radio on 14 November 1922 and regular television on 2 November 1936. The Holidays with Pay Act was passed in 1938.", svg: tpChain(["14 Nov 1922", "2 Nov 1936", "1938"]), fact: "Daily radio began on 14 November 1922, television on 2 November 1936, and the Holidays with Pay Act in 1938.", words: [["recorded", "written down at the time"]] },
        { say: "Some things differ between sources. The cinema peak is 1946 or 1948. The first broadcast of television has no surviving recording.", svg: tpCards("Differing", [["Cinema peak", "1946 or 1948"], ["First TV night", "No recording"]], ["#c8761f", "#c8432f"]), predict: P("How should you write the cinema peak?", ["About 1946 to 1948", "Exactly 1946, no doubt"], 0, "About 1946 to 1948."), fact: "Parliament gives 1946; a British Newspaper Archive article gives 1948.", words: [["about", "close to, not exact"]] },
        { say: "Why leisure changed is debated. Many things mattered: wages, new machines, laws and tastes. Historians weigh them differently.", svg: tpChain(["New machines", "New laws", "New tastes"]), fact: "Cinema fell during the 1950s as affluence, television and the diversification of leisure grew (University of London Press).", words: [["debate", "to discuss different views"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Recorded or differing?", hint: "Dates are firm. Causes differ.",
        bins: [{ id: "rec", label: "Well recorded" }, { id: "deb", label: "Differs or debated" }],
        items: [{ id: "rad", label: "Daily BBC radio began on 14 November 1922", icon: "paper", bin: "rec" }, { id: "tv", label: "Regular television began on 2 November 1936", icon: "paper", bin: "rec" }, { id: "act", label: "The Holidays with Pay Act was passed in 1938", icon: "paper", bin: "rec" }, { id: "peak", label: "Whether cinema peaked in 1946 or 1948", icon: "ruler", bin: "deb" }, { id: "rec2", label: "What the first television night looked like", icon: "pen", bin: "deb" }, { id: "why", label: "Exactly why cinema fell", icon: "beads", bin: "deb" }] }, SORTCFG) }, [
        Q("Which of these is well recorded?", "Daily BBC radio began on 14 November 1922", [["The exact reason cinema fell", "false-certainty"], ["The look of the first TV night", "false-certainty"]], "Recorded.", "SMG-2LO"),
        Q("Which differs between sources?", "The cinema peak year", [["The date of the first TV service", "false-certainty"], ["The year of the 1938 Act", "false-certainty"]], "Peak year differs.", "BNA-CINEMA"),
        Q("When did regular television begin?", "2 November 1936", [["2 November 1963", "number-swap"], ["2 November 1836", "number-swap"]], "2 November 1936.", "OU-ALLY"),
        Q("Which law helped paid holidays?", "The Holidays with Pay Act 1938", [["The Bank Holiday Act 1871 only", "time-direction"], ["Peel's Act 1829", "time-direction"]], "The 1938 Act.", "HE-SEASIDE"),
        Q("What fell by 85% as television spread?", "Cinema admissions", [["Radio sets", "false-certainty"], ["Paid holidays", "false-certainty"]], "Cinema admissions.", "PARL-CINEMA"),
        Q("What does debated mean?", "People argue about it", [["Everyone agrees", "false-certainty"], ["It is carved in stone", "word-guess"]], "People argue.", "UOL-CINEMA", true)
      ])
    ]
  });
})();
