window.COURSE_DATA = {
  course: {
    title: "კურსის მისიის პანელი",
    subtitle: "HTML / CSS სტარტი",
    welcome:
      "აქედან სტუდენტები პირდაპირ გახსნიან დავალებებს, წაიკითხავენ ინსტრუქციებს, მიიღებენ დახმარებას და შეამოწმებენ ცოდნას პატარა ქვიზებით."
  },
  repoGuide: {
    title: "რეპო მზად არის ატვირთვისთვის",
    text:
      "ეს საქაღალდე უკვე git რეპოა. შემდეგი ნაბიჯია GitHub-ზე ახალი repository-ის შექმნა და ამ ფაილების ატვირთვა."
  },
  missions: [
    {
      id: "mission-1",
      slug: "pirveli-html-gverdi",
      title: "მისია 1 — პირველი HTML გვერდი",
      emoji: "01",
      category: "დამწყები",
      status: "დასრულებული",
      difficulty: "მარტივი",
      dueDate: "12 აპრ",
      isNew: false,
      githubUrl: "https://classroom.github.com/a/06Bjpwap",
      folder: "homework-1-html-intro",
      summary:
        "შექმენი შენი პირველი სტრუქტურირებული HTML გვერდი და კომფორტულად იგრძენი თავი სათაურებთან, ტექსტთან და სურათებთან მუშაობაში.",
      learningGoal:
        "გაიგო HTML დოკუმენტის საბაზისო სტრუქტურა და გვერდის სწორი ორგანიზება.",
      instructions:
        "გამოიყენე სემანტიკური ტეგები, გააკეთე სუფთა სტრუქტურა და დაწერე კოდი ისე, რომ მარტივად იკითხებოდეს.",
      steps: [
        "გახსენი დავალების GitHub ბმული და ყურადღებით წაიკითხე ინსტრუქცია.",
        "შექმენი საჭირო HTML ფაილი შესაბამის საქაღალდეში.",
        "დაამატე სათაურები, ტექსტი, სურათები და სხვა ძირითადი ელემენტები.",
        "ბოლოს გადაამოწმე, რომ სტრუქტურა სწორად იკითხებოდეს."
      ],
      requirements: [
        "გამოიყენე სწორი HTML boilerplate.",
        "დაამატე აზრიანი სათაურები და კონტენტი.",
        "დაიცავი სუფთა ინდენტაცია."
      ],
      bonus:
        "დაამატე ერთი პატარა კრეატიული ბლოკი, რომელიც გვერდს უფრო შენსას გახდის.",
      resources: ["HTML სტრუქტურა", "Heading hierarchy", "Image tag"],
      mentorTip:
        "ჯერ სტრუქტურა ააწყვე. დიზაინი შემდეგ ბევრად მარტივი იქნება.",
      preview: ["Boilerplate", "სათაურები", "სურათები", "სია"]
    },
    {
      id: "mission-2",
      slug: "cxrilebi-da-monacemebi",
      title: "მისია 2 — ცხრილები და მონაცემები",
      emoji: "02",
      category: "ვარჯიში",
      status: "მუშაობაში",
      difficulty: "საშუალო",
      dueDate: "16 აპრ",
      isNew: true,
      githubUrl: "https://classroom.github.com/a/0w2fpDJl",
      folder: "homework-2-html-tables-exercise",
      summary:
        "ისწავლე მონაცემების ცხრილის ფორმატში გამოტანა caption, thead, tbody და სწორი სათაურების გამოყენებით.",
      learningGoal:
        "გაიგო როდის უნდა გამოიყენო table და როგორ გახადო ცხრილი წაკითხვადი.",
      instructions:
        "ააწყე სემანტიკური ტაბულური სტრუქტურა და განსაკუთრებული ყურადღება მიაქციე წაკითხვადობას.",
      steps: [
        "წაიკითხე სავარჯიშო და მონიშნე რა მონაცემებია საჭირო.",
        "ააწყე table, caption, thead, tbody და საჭიროების შემთხვევაში tfoot.",
        "შეინარჩუნე თანმიმდევრული სტილი და სუფთა ჩანაწერი.",
        "ბრაუზერში გახსენი და გადაამოწმე განლაგება."
      ],
      requirements: [
        "table გამოიყენე მხოლოდ რეალური მონაცემებისთვის.",
        "დაამატე caption და column headings.",
        "შეინარჩუნე სუფთა markup."
      ],
      bonus:
        "ცხრილის ქვემოთ დაამატე მოკლე განმარტება რას აჩვენებს ეს მონაცემები.",
      resources: ["Table anatomy", "Caption", "Semantic HTML"],
      mentorTip:
        "თუ ცხრილი რთულად იკითხება, ჯერ შიგთავსი გაამარტივე და მერე მიხედე დიზაინს.",
      preview: ["Caption", "thead", "tbody", "tfoot"]
    },
    {
      id: "mission-3",
      slug: "media-integracia",
      title: "მისია 3 — მედიის ინტეგრაცია",
      emoji: "03",
      category: "ვარჯიში",
      status: "მოლოდინში",
      difficulty: "საშუალო",
      dueDate: "20 აპრ",
      isNew: false,
      githubUrl: "https://classroom.github.com/a/1KADeOj8",
      folder: "homework-3-html-video-audio-iframe",
      summary:
        "ჩასვი ვიდეო, აუდიო და iframe ისე, რომ გვერდი დარჩეს მოწესრიგებული და გასაგები.",
      learningGoal:
        "გაიგო media ელემენტების გამოყენება და embed-ის ძირითადი წესები.",
      instructions:
        "დაამატე მედია ელემენტები, აღწერე ისინი და შეინარჩუნე სუფთა სტრუქტურა.",
      steps: [
        "გახსენი რეპო და ნახე არსებული ფაილები.",
        "დაამატე მოთხოვნილი video, audio ან iframe ელემენტები.",
        "მიანიჭე სექციებს მკაფიო სათაურები.",
        "გადაამოწმე, რომ ყველა მედია მუშაობდეს სწორად."
      ],
      requirements: [
        "გამოიყენე სწორი media ტეგები.",
        "კონტენტი დაყავი მკაფიო სექციებად.",
        "დაამატე აღწერები ან სათაურები."
      ],
      bonus:
        "ააწყე პატარა media showcase ბლოკი, სადაც ელემენტები ერთად გამოჩნდება.",
      resources: ["Video tag", "Audio tag", "Iframe basics"],
      mentorTip:
        "embed-ის წინ სტუდენტმა უნდა იცოდეს რას ნახავს ან რას მოუსმენს.",
      preview: ["ვიდეო", "აუდიო", "Iframe", "აღწერები"]
    },
    {
      id: "mission-4",
      slug: "space-journey-part-1",
      title: "Space Journey პროექტი — ნაწილი 1",
      emoji: "04",
      category: "პროექტი",
      status: "მოლოდინში",
      difficulty: "საშუალო",
      dueDate: "24 აპრ",
      isNew: false,
      githubUrl: "https://classroom.github.com/a/QquYM7y6",
      folder: "homework-4-space-journey-part1",
      summary:
        "პირველი დიდი პროექტი, სადაც HTML სტრუქტურა უკვე უფრო სცენარიან და ვიზუალურად გამორჩეულ ამოცანაში გამოიყენება.",
      learningGoal:
        "სემანტიკური HTML გადააქციო უფრო სრულყოფილ, თემატურ გვერდად.",
      instructions:
        "დაიცავი დავალებაში მოცემული კლასები და ID-ები, და ააწყვე ყველა მოთხოვნილი სექცია სწორად.",
      steps: [
        "წაიკითხე README და EXERCISE ფაილები.",
        "ააწყვე header, cards, schedule table და booking form.",
        "არ შეცვალო მოთხოვნილი კლასები და ID-ები.",
        "შეამოწმე რომ ყველა ნაწილი ნამდვილად არსებობს."
      ],
      requirements: [
        "გამოიყენე semantic sections და articles.",
        "აუცილებლად ჩასვი table და form.",
        "დაიცავი მოთხოვნილი სახელები."
      ],
      bonus:
        "HTML-ის დასრულების შემდეგ დაამატე მსუბუქი polish CSS-ით.",
      resources: ["Semantic sections", "Forms", "Tables"],
      mentorTip:
        "დიდ დავალებაში ჯერ skeleton ააწყვე, მერე უკვე დეტალებზე გადადი.",
      preview: ["Header", "Cards", "Table", "Form"]
    },
    {
      id: "mission-5",
      slug: "space-journey-part-2",
      title: "Space Journey პროექტი — ნაწილი 2",
      emoji: "05",
      category: "პროექტი",
      status: "მოლოდინში",
      difficulty: "რთული",
      dueDate: "28 აპრ",
      isNew: false,
      githubUrl: "https://classroom.github.com/a/om7GNoCM",
      folder: "homework-5-space-journey-part2",
      summary:
        "თემატური სამყაროს განვითარება უფრო კომპლექსური სექციებით, სტრუქტურით და დეტალური ინსტრუქციით.",
      learningGoal:
        "დეტალური brief სწორ HTML სტრუქტურად თარგმნო.",
      instructions:
        "იმუშავე ნაბიჯ-ნაბიჯ, დაიცავი სახელები და ყველა სექცია ააწყვე იმ თანმიმდევრობით, როგორც brief-შია.",
      steps: [
        "გაეცანი ისტორიულ კონტექსტს და გვერდის სექციებს.",
        "ააწყე hero და ძირითადი ბლოკები სწორი მიმდევრობით.",
        "გადაამოწმე asset paths.",
        "მთლიანად შეადარე შედეგი მოთხოვნებს."
      ],
      requirements: [
        "შეინარჩუნე სუფთა semantic grouping.",
        "დაიცავი naming convention.",
        "არ გამოტოვო footer და cards."
      ],
      bonus:
        "დაამატე ერთი usability improvement, მაგალითად anchors ან უკეთესი section flow.",
      resources: ["Content structure", "Assets", "Project review"],
      mentorTip:
        "დეტალურ დავალებაში checkbox-ივით მიჰყევი თითოეულ მოთხოვნას.",
      preview: ["Hero", "Content blocks", "Assets", "Footer"]
    },
    {
      id: "mission-6",
      slug: "space-journey-part-3",
      title: "Space Journey პროექტი — ნაწილი 3",
      emoji: "06",
      category: "ფინალი",
      status: "მოლოდინში",
      difficulty: "რთული",
      dueDate: "2 მაი",
      isNew: true,
      githubUrl: "https://classroom.github.com/a/D7wHRN95",
      folder: "homework-6-space-journey-part3",
      summary:
        "ფინალური მისია, სადაც სტრუქტურა, ერთიანობა და კრეატიულობა ერთად უნდა იმუშაოს.",
      learningGoal:
        "შექმნა ისეთი HTML გვერდი, რომელიც უკვე დასრულებულ პროდუქტს ჰგავს.",
      instructions:
        "გამოიყენე brief, გაიარე ყველა სექცია და კონტენტი ზუსტად ჩასვი მოთხოვნის მიხედვით.",
      steps: [
        "გახსენი საბოლოო დავალების რეპო და brief.",
        "ჯერ მთლიან layout-ს ჩაუყარე საფუძველი.",
        "მოარგე assets და naming.",
        "ბოლოს გააკეთე სრული QA markup-ზე."
      ],
      requirements: [
        "ჩასვი ყველა საჭირო menu card და სექცია.",
        "გამოიყენე სწორი stylesheet path.",
        "შეინარჩუნე თანმიმდევრული საბოლოო შედეგი."
      ],
      bonus:
        "დაამატე ერთი გამორჩეული დეტალი, რომელიც გვერდს მეტად დასრულებულს გახდის.",
      resources: ["Project planning", "Consistency", "Final checklist"],
      mentorTip:
        "ფინალში მთავარი არის ერთიანობა. ერთნაირი ხარისხი ბოლომდე შეინარჩუნე.",
      preview: ["Hero", "Cards", "Overlay", "Footer"]
    }
  ],
  helpTopics: [
    {
      title: "როგორ ავტვირთო დავალება",
      body:
        "დაასრულე ფაილები, გადაამოწმე სახელები, შემდეგ გააკეთე commit და push GitHub-ზე deadline-მდე."
    },
    {
      title: "როგორ გადმოვწერო GitHub-დან",
      body:
        "შეგიძლია გამოიყენო git clone, ან თუ ჯერ command line არ იცი, გამოიყენო Download ZIP."
    },
    {
      title: "რით დავიწყო დავალება",
      body:
        "ჯერ README წაიკითხე ბოლომდე, შემდეგ ააწყე HTML სტრუქტურა და ამის შემდეგ გადადი ვიზუალურ ნაწილზე."
    },
    {
      title: "თუ რამე არ მუშაობს",
      body:
        "პირველ რიგში შეამოწმე დაუხურავი tag-ები, არასწორი file path-ები და assets საქაღალდის მდებარეობა."
    }
  ],
  resources: [
    {
      title: "Git და GitHub საფუძვლები",
      text: "Clone, commit, push და pull მარტივი ენით.",
      link: "https://docs.github.com/en/get-started/start-your-journey/hello-world"
    },
    {
      title: "HTML საფუძვლები",
      text: "MDN-ის კარგი საწყისი რესურსი HTML-ისთვის.",
      link: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content"
    },
    {
      title: "CSS საფუძვლები",
      text: "Selectors, spacing, colors და layout-ის საწყისი ცოდნა.",
      link: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics"
    },
    {
      title: "ატვირთვის სწრაფი ჩეკლისტი",
      text: "სტრუქტურა, assets, preview, commit, push.",
      link: "#repo-guide"
    },
    {
      title: "Intro to Web Dev",
      text: "საწყისი სასწავლო PDF ვებ-დეველოპმენტის შესავლით.",
      link: "assets/Intro to Web Dev.pptx (1).pdf"
    },
    {
      title: "Git / GitHub Classroom",
      text: "სასწავლო ფაილი Git-ის, GitHub-ის და Classroom-ის გამოყენებაზე.",
      link: "assets/Session 3 - Git _ GitHub _ GitHub Classroom.pdf"
    },
    {
      title: "Semantic HTML და Advanced Elements",
      text: "სასწავლო პრეზენტაცია semantic HTML-ის და უფრო რთული ელემენტების შესახებ.",
      link: "assets/Structuring_Content_with_Semantic_HTML_and_Advanced_Elements.pptx"
    },
    {
      title: "Audio / Video / Iframe მასალა",
      text: "მედია ელემენტებზე დამატებითი სასწავლო ფაილი.",
      link: "assets/HTML_audio_video_iframe.pptx"
    }
  ],
  onboarding: [
    "გახსენი ყველაზე ახალი მისია და ერთხელ ბოლომდე წაიკითხე brief.",
    "ჯერ HTML სტრუქტურა ააწყვე და მხოლოდ შემდეგ გადადი გასტილვაზე.",
    "თუ გაიჭედე, Help Center გამოიყენე, შემთხვევით არ გამოიცნო."
  ],
  quizzes: [
    {
      id: "quiz-html-basics",
      title: "HTML სწრაფი შემოწმება",
      topic: "სტრუქტურა",
      questions: [
        {
          prompt: "რომელი ტეგი მოიცავს გვერდის მთავარ უნიკალურ კონტენტს?",
          options: ["<main>", "<table>", "<span>"],
          answer: 0,
          explanation: "<main> გამოიყენება გვერდის ძირითადი შინაარსისთვის."
        },
        {
          prompt: "ნავიგაციის ლინკებისთვის რომელი ელემენტია სწორი?",
          options: ["<nav>", "<article>", "<footer>"],
          answer: 0,
          explanation: "ნავიგაციის ბლოკი უნდა იყოს <nav>-ში."
        }
      ]
    },
    {
      id: "quiz-media",
      title: "მედიის მინი ქვიზი",
      topic: "ემბედები",
      questions: [
        {
          prompt: "რომელი ტეგი გამოიყენება აუდიოს ჩასასმელად?",
          options: ["<media>", "<audio>", "<sound>"],
          answer: 1,
          explanation: "<audio> არის სტანდარტული HTML ელემენტი ხმისთვის."
        },
        {
          prompt: "თუ სურათი არ ჩანს, პირველად რას გადაამოწმებ?",
          options: ["ფაილის მისამართს", "ფონტის სახელს", "ბრაუზერის თემას"],
          answer: 0,
          explanation: "ყველაზე ხშირი პრობლემა არასწორი path-ია."
        }
      ]
    }
  ]
};
