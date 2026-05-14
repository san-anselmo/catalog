"use strict";

const BOOKS = [
  {
    "id": "b1",
    "title": "Santelmo Issue 13 — Translations",
    "author": "Various writers",
    "category": "Journal",
    "year": 2025,
    "price": 600,
    "stock": -1,
    "isbn": "29603536",
    "lang": "Filipino",
    "img": "images/s13.jpg",
    "issueNum": 13,
    "blurb": "Natatanging isyu sa pagsalin sa Filipino; tampok ang 50 sa mga batikang manunulat ng ating bansa. Ang isyu ng Santelmo na ito ay itinuturing na komprehensibong sangguni tungkol sa pagsasalin.",
    "image": "assets/images/santelmoissue13translations.png"
  },
  {
    "id": "b2",
    "title": "Hanggahan at Pagtula",
    "editor": "RR Cagalingan, Karl Orit, Romulo Baquiran Jr.",
    "category": "Poetry",
    "year": 2025,
    "price": 350,
    "stock": -1,
    "isbn": "9786218230439",
    "lang": "English & Filipino",
    "img": "images/hanggahan.jpg",
    "blurb": "A compilation of the winning poems of San Anselmo Publications, Inc.'s annual national poetry challenge in 2024",
    "image": "assets/images/hanggahanatpagtula.png"
  },
  {
    "id": "b3",
    "title": "Herstory",
    "author": "Various authors",
    "category": "Non-Fiction",
    "year": 2025,
    "price": 720,
    "stock": -1,
    "isbn": "",
    "lang": "English",
    "img": "images/herstory.jpg",
    "blurb": "20+ inspiring women —public servants, activists, advocates, artists— write about their reflections on Martial Law, the 1986 EDSA People Power Revolution, and working in government.",
    "image": "assets/images/herstory.png"
  },
  {
    "id": "b4",
    "title": "Walang Makitang Langit",
    "author": "Che Sarigumba",
    "category": "Fiction",
    "year": 2025,
    "price": 350,
    "stock": -1,
    "isbn": "9786218230415",
    "lang": "Filipino",
    "img": "images/walang.jpg",
    "blurb": "Sundan ang peryodistang si Patring sa kanyang pakikibaka sa korapsyon, patayan, krimen at pag-ibig sa gitna ng drug war.",
    "image": "assets/images/walangmakitanglangit.png"
  },
  {
    "id": "b5",
    "title": "Dog Country",
    "author": "Marvin B. Aceron",
    "category": "Poetry",
    "year": 2025,
    "price": 180,
    "stock": -1,
    "isbn": "9786218230392",
    "lang": "English",
    "img": "images/dogcountry.jpg",
    "blurb": "A book of poems where dogs speak. They remember wars. Toast lost loves. Debate the use of power. Sing jazz. Tell the truths humans refuse to say. At the center: \"Dogressman,\" a one-act verse play. A secret assembly of animals. A vote: should we take back the gift of speech from humankind? And then there's \"The Dogs of Jabalya,\" a poem that stares straight into the dark. You will not walk away unchanged. This is not just a book. It is a silence returned. A howl made clean.",
    "image": "assets/images/dogcountry.png"
  },
  {
    "id": "b6",
    "title": "Reinventing Resistance (Memoir of an Accidental Activist)",
    "author": "Ed Garcia",
    "category": "Non-Fiction",
    "year": 2025,
    "price": 720,
    "stock": -1,
    "isbn": "9786218230378",
    "lang": "English",
    "img": "images/reinventing.jpg",
    "blurb": "\"A Memoir which records our country's struggle against the dictatorship. Reminds me of a friend forged in the streets and the stand-off at the Welcome Rotunda, braving tear gas and water cannons at the height of martial law. Courage, commitment and consistency—hallmarks of a unique Memoir that is a must reading for our youth.\" — former senator Bobby Tañada",
    "image": "assets/images/reinventingresistancememoirofanaccidentalactivist.png"
  },
  {
    "id": "b44",
    "title": "Chronicle of a Life Untold: A Testament to Hope",
    "author": "Ed Garcia",
    "category": "Non-Fiction",
    "year": 2026,
    "price": 330,
    "stock": -1,
    "isbn": "",
    "lang": "English",
    "img": "images/chronicles.jpg",
    "blurb": "In this retelling of his life story, Ed Garcia provides a stirring call to action for a new generation. The book reflects on a past where people remained undeterred by repressive rule and corrupt leadership, instead choosing to pursue a path of just peace. As we face modern challenges of systemic corruption, this work serves as a reminder that we are \"bearers of hope which cannot be extinguished and will not die\".",
    "image": "assets/images/chronicleofalifeuntoldatestamenttohope.png"
  },
  {
    "id": "b7",
    "title": "Santelmo Issue 12 — Crossroads",
    "author": "Various writers",
    "category": "Journal",
    "year": 2025,
    "price": 1300,
    "stock": -1,
    "isbn": "29603536",
    "lang": "English & Filipino",
    "img": "images/s12.jpg",
    "issueNum": 12,
    "blurb": "An incendiary collection of essays, poems, fiction, and political art from some of the country's fiercest voices.\n\nSpecial Feature: Spotlight on Heidi Lloce-Mendoza, former COA Commissioner and long-time public servant, in \"Audit is Life!\" by Adelle Chua—a gripping portrait of integrity under fire.\n\nAlso inside: Poems by Marvin B. Aceron, Jim Pascual Agustin, and Alma Anonas-Carpio; a bold art feature on political cartoons; a special visual folio by Lourd de Veyra; and sharp political and literary essays from Ian Rosales Casocot, Alfred A. Yuson, and Gay Ace Domingo.",
    "image": "assets/images/santelmoissue12crossroads.png"
  },
  {
    "id": "b8",
    "title": "Santelmo Issue 11 — Pelikula Journal",
    "author": "Various writers",
    "category": "Journal",
    "year": 2024,
    "price": 1500,
    "stock": -1,
    "isbn": "29603536",
    "lang": "English & Filipino",
    "img": "images/s11.jpg",
    "issueNum": 11,
    "note": "Printed on Demand",
    "blurb": "Santelmo Magazine Issue Number 11 — Pelikula Journal is Santelmo's thickest issue yet at 232 pages. Guest-edited by Noel Ferrer, the magnificent volume gathers both the established and new voices of Philippine cinema such as directors Jim Libiran, Jose Javier Reyes, Paolo Villaluna, and Pepe Diokno, writers Ricky Lee, Giancarlo Abrahan, Sarge Lacuesta, Jerry Gracio, and Alfred Yuson, animator Avid Liongoren, producer Nessa Valdellon, critics Patrick Flores and Joel David, and many others. Includes tributes to Mother Lily Monteverde, Marilou Diaz-Abaya, Jaclyn Jose, Peque Gallaga, and features on Nora Aunor and Vilma Santos.",
    "image": "assets/images/santelmoissue11pelikulajournal.png"
  },
  {
    "id": "b9",
    "title": "Santelmo Issue 10 — Kabataan Isyu",
    "author": "Various writers",
    "category": "Journal",
    "year": 2024,
    "price": 600,
    "stock": -1,
    "isbn": "29603536",
    "lang": "English & Filipino",
    "img": "images/s10.jpg",
    "issueNum": 10,
    "blurb": "The theme of Santelmo Magazine Issue 10 is youth. Established and new writers look back on the lessons they've learned, realizing that every decision, calculated risk and encounter was an opportunity to live authentically. Contents include works by National Artist Virgilio Almario, Jose Victor Torres, Frank Cimatu, and more.",
    "image": "assets/images/santelmoissue10kabataanisyu.png"
  },
  {
    "id": "b10",
    "title": "Ano ang Demokrasya?",
    "author": "Virgilio S. Almario",
    "category": "Children's Literature",
    "year": 2024,
    "price": 270,
    "stock": -1,
    "isbn": "9786218230347",
    "lang": "Filipino",
    "img": "images/demokrasya.jpg",
    "blurb": "Bibigyan ng masinsinang paliwanag ng Pambansang Alagad ng Sining na si Virgilio S. Almario kung ano nga ba talaga ang demokrasya, mula sa pinagmulan nito sa sinauang Griyego hanggang sa pag-usbong nito sa kasaysayan ng Pilipinas.",
    "image": "assets/images/anoangdemokrasya.png"
  },
  {
    "id": "b11",
    "title": "Sa Bingit ng mga Panaginip",
    "author": "Various Authors",
    "category": "Poetry",
    "year": 2024,
    "price": 330,
    "stock": -1,
    "isbn": "9786218230330",
    "lang": "Filipino",
    "img": "images/bingit.jpg",
    "blurb": "Antolohiya ng mga nagwaging tula mula sa Pambansang Araw ng Pagtula 2023. Tampok dito ang pinakamahusay na akda ng mga makatang Pilipino na sumagot sa mga hamon ng pagninilay sa sarili, kalusugan ng bayan, katarungan, kalayaan at kapangyarihan ng salita.",
    "image": "assets/images/sabingitngmgapanaginip.png"
  },
  {
    "id": "b12",
    "title": "Tagay!",
    "editor": "Mike Doria",
    "category": "Poetry",
    "year": 2025,
    "price": 165,
    "stock": -1,
    "isbn": "9786218230354",
    "lang": "English & Filipino",
    "img": "images/tagay.jpg",
    "blurb": "From San Anselmo Press' Pamphlet series comes a collection of poems and essays in Filipino and English that celebrate life's milestones and journeys. The authors include Mike Doria, Christine Marie Lim Magpile, Tag Cavello, Richard Muñiz, Nathaniel Dela Cruz, Mara Carr Umpad, Josephine Rustomji, Rossana Unson, Alexis Araneta, Lourd Gregory Crisol, Jizelle Naval, Voltaire Bacsa, and Marvin Aceron.",
    "image": "assets/images/tagay.png"
  },
  {
    "id": "b13",
    "title": "Surviving 'til First Light",
    "editor": "Dulce Sanchez",
    "category": "Anthology",
    "year": 2024,
    "price": 165,
    "stock": -1,
    "isbn": "9786218230323",
    "lang": "English",
    "img": "images/surviving.jpg",
    "blurb": "From San Anselmo Press' Pamphlet series comes a collection of poems, fiction and non-fiction that illustrates the complexities of recovery and living once more. Writers: Mookie Katigbak-Lacuesta, Mavi Arcega, Martin Macasaet, Tag Cavello, Merlin Alunan, Jan Philippe V. Carpio, Alvin Rosales, David Montecillo, Macario Ofilada Mina, Rossana L. Unson, Bill Fuentes and Alma Anonas-Carpio.",
    "image": "assets/images/survivingtilfirstlight.png"
  },
  {
    "id": "b14",
    "title": "Rebirth",
    "editor": "Mike Doria",
    "category": "Anthology",
    "year": 2024,
    "price": 165,
    "stock": -2,
    "isbn": "9786218230316",
    "lang": "English",
    "img": "images/rebirth.jpg",
    "note": "Currently Not Available",
    "blurb": "Another title from San Anselmo Press' Pamphlet Series, \"Rebirth\" captures the recollections of loss, grief, and separation during the happiest time of the year. The anthology gracefully celebrates the recovery of the souls who despaired behind the bright Christmas lights and beneath the fireworks.",
    "image": "assets/images/rebirth.png"
  },
  {
    "id": "b15",
    "title": "Santelmo Issue 9 — Genius Loci",
    "author": "Various writers",
    "category": "Journal",
    "year": 2024,
    "price": 600,
    "stock": -1,
    "isbn": "29603536",
    "lang": "English & Filipino",
    "img": "images/s9.jpg",
    "issueNum": 9,
    "blurb": "Wander through the wonder of words through the essays, articles, short stories and poems in Santelmo Issue 9. A sampling of the contents: Bing Caballero takes us to Finland. Solana Perez writes about her journey to Russia. Danton Remoto's poems traverse Boracay, Zambales, Angkor Wat and Oxford.",
    "image": "assets/images/santelmoissue9geniusloci.png"
  },
  {
    "id": "b16",
    "title": "Six Filipino Women for Justice",
    "editor": "Asuncion David Maramba",
    "category": "Non-Fiction",
    "year": 2024,
    "price": 720,
    "stock": 0,
    "isbn": "9786218230293",
    "lang": "English",
    "img": "images/sixwomen.jpg",
    "note": "Sold Out, Awaiting 2nd Printing",
    "blurb": "\"Six Filipino Women for Justice\" is a profound exploration of resilience and the quest for equity. Editor Asuncion David Maramba crafts an insightful anthology that casts light on six Filipino women at the forefront of challenging and navigating through the nation's flawed judicial landscape.",
    "image": "assets/images/sixfilipinowomenforjustice.png"
  },
  {
    "id": "b17",
    "title": "Lubog sa Ulap",
    "author": "Emmanuel Quintos Velasco",
    "category": "Poetry",
    "year": 2024,
    "price": 330,
    "stock": -1,
    "isbn": "9786218230309",
    "lang": "Filipino",
    "img": "images/lubog.jpg",
    "blurb": "Bagong aklat ng mga tula mula sa 2018 National Book Award winner na si Emmanuel Quintos Velasco. Inilarawan ng Pambansang Alagad ng Sining na si Ginoong Virgilio Almario na ang mga tula ni Emman ay isang pag-uusisa sa kasalukuyan laban sa lente ng nakamihasnan.",
    "image": "assets/images/lubogsaulap.png"
  },
  {
    "id": "b18",
    "title": "Santelmo Issue 8 — Food & Culinary Culture",
    "author": "Various writers",
    "category": "Journal",
    "year": 2024,
    "price": 600,
    "stock": -1,
    "isbn": "29603536",
    "lang": "English & Filipino",
    "img": "images/s8.jpg",
    "issueNum": 8,
    "blurb": "The eighth issue of Santelmo Literary Magazine delves into the culinary arts as not just a field of creativity and skill but as a medium through which people experience, remember and convey love.",
    "image": "assets/images/santelmoissue8foodculinaryculture.png"
  },
  {
    "id": "b19",
    "title": "Santelmo Issue 7 — Health & Wellness",
    "author": "Various writers",
    "category": "Journal",
    "year": 2024,
    "price": 600,
    "stock": -1,
    "isbn": "29603536",
    "lang": "English & Filipino",
    "img": "images/s7.jpg",
    "issueNum": 7,
    "blurb": "The seventh issue of Santelmo Literary Magazine is a tribute to literature as a guiding light amid the chaos and challenges of modern living. In the words of Executive Publisher Marvin Aceron, \"(The issue) is a celebration of how words can heal, connect, and empower.\"",
    "image": "assets/images/santelmoissue7healthwellness.png"
  },
  {
    "id": "b20",
    "title": "Specimen Zero",
    "author": "Joel Pablo Salud",
    "category": "Fiction",
    "year": 2023,
    "price": 510,
    "stock": -1,
    "isbn": "978621230262",
    "lang": "English",
    "img": "images/specimen.jpg",
    "blurb": "\"Anime, computer games, social media and popular culture comingle in this fantastic novel. An intellectual novel, it ranges widely from Greek and Mesopotamian myths to the threat of a nuclear doomsday.\" —Danton Remoto",
    "image": "assets/images/specimenzero.png"
  },
  {
    "id": "b21",
    "title": "Memory & Freedom",
    "editor": "Alma Anonas-Carpio",
    "category": "Anthology",
    "year": 2023,
    "price": 195,
    "stock": -1,
    "isbn": "9786218230279",
    "lang": "English",
    "img": "images/memory.jpg",
    "blurb": "Contained in San Anselmo Press' first chapbook are short but powerful reads: fiction, poetry, prose vignettes taken from life itself. These little stories, small poems and beloved memories give us identity, purpose, drive and the strength to face each day with courage.",
    "image": "assets/images/memoryfreedom.png"
  },
  {
    "id": "b22",
    "title": "Kafka in the Tropics",
    "author": "Krip Yuson",
    "category": "Poetry",
    "year": 2023,
    "price": 250,
    "stock": 0,
    "isbn": "9786218230255",
    "lang": "English",
    "img": "images/kafka.jpg",
    "note": "Sold Out, Awaiting 2nd Printing",
    "blurb": "Noted author Alfred \"Krip\" Yuson weaves his literary magic again with his enchanting and thought-provoking poetry that brings the reader into an uplifting, wonderful journey!",
    "image": "assets/images/kafkainthetropics.png"
  },
  {
    "id": "b23",
    "title": "Conversations With Mommy",
    "author": "Rene C. de Jesus",
    "category": "Inspirational",
    "year": 2024,
    "price": 330,
    "stock": -1,
    "isbn": "9786218230231",
    "lang": "English",
    "img": "images/mommy.jpg",
    "blurb": "In this inspiring bestseller, corporate executive Rene C. de Jesus chronicles in a series of letters his love for his mother who was facing imminent death.",
    "image": "assets/images/conversationswithmommy.png"
  },
  {
    "id": "b24",
    "title": "Radical: Readings in Rizal & History",
    "author": "John Nery",
    "category": "Non-Fiction",
    "year": 2023,
    "price": 540,
    "stock": -1,
    "isbn": "9786218230248",
    "lang": "English",
    "img": "images/radical.jpg",
    "blurb": "Veteran journalist John Nery has channeled his avid passion on Jose Rizal into this volume of essays. Reviewers describe the compelling book as \"great\" and \"scholarly\". This is definitely a must-read for history buffs, patriots, teachers and the youth.",
    "image": "assets/images/radicalreadingsinrizalhistory.png"
  },
  {
    "id": "b25",
    "title": "Santelmo Issue 6",
    "author": "Various writers",
    "category": "Journal",
    "year": 2023,
    "price": 600,
    "stock": -1,
    "isbn": "29603536",
    "lang": "English & Filipino",
    "img": "images/s6.jpg",
    "issueNum": 6,
    "blurb": "Santelmo Issue Number 6 is a literary treasure chest, showcasing the brilliant works of major Filipino poets, writers and artists, including two National Artists for Literature. The issue has a special focus on the poets and artists who created works for the \"Kislap Diwa\" exhibit at the National Museum.",
    "image": "assets/images/santelmoissue6.png"
  },
  {
    "id": "b26",
    "title": "Santelmo Issue 5 — The Justice Issue",
    "author": "Various writers",
    "category": "Journal",
    "year": 2023,
    "price": 600,
    "stock": -1,
    "isbn": "29603536",
    "lang": "English & Filipino",
    "img": "images/s5.jpg",
    "issueNum": 5,
    "blurb": "This issue is devoted to the theme of Justice with certain works inspired by former Senator Atty. Leila de Lima, who, at that time, was still in prison amid court acquittal for two of three criminal charges.",
    "image": "assets/images/santelmoissue5thejusticeissue.png"
  },
  {
    "id": "b27",
    "title": "Confessions of An Ex-Jesuit",
    "author": "Ibarra M. Gonzalez, PhD",
    "category": "Inspirational",
    "year": 2019,
    "price": 680,
    "stock": -1,
    "isbn": "9786219602174",
    "lang": "English",
    "img": "images/exjesuit.jpg",
    "blurb": "In Confessions of an Ex-Jesuit, Ibarra M. Gonzalez, PhD, reflects upon his decision and life after leaving the Society of Jesus and reiterates the Gospel truth that we are all consecrated priests through Baptism.",
    "image": "assets/images/confessionsofanexjesuit.png"
  },
  {
    "id": "b28",
    "title": "A Quick Guide: Top 20 Changes to the Rules of Civil Procedure & Revised Rules on Evidence",
    "author": "Noel Oliver Punzalan, JD",
    "category": "General Reference",
    "year": 2020,
    "price": 249,
    "stock": -1,
    "isbn": "9786219602198",
    "lang": "English",
    "img": "images/civil.jpg",
    "blurb": "Far Eastern University law professor Atty. Noel Oliver Punzalan (+) has compiled the most pertinent changes in the rules of court that was implemented in May 2020. A handy guide for lawyers and law students. Certified bestseller with almost 3,000 copies sold in less than eight months!",
    "image": "assets/images/aquickguidetop20changestotherulesofcivilprocedurerevisedrulesonevidence.png"
  },
  {
    "id": "b29",
    "title": "Rules for the E-Notary",
    "author": "Shyanne T. Juan-Monera, JD",
    "category": "General Reference",
    "year": 2020,
    "price": 249,
    "stock": -1,
    "isbn": "978621",
    "lang": "English",
    "img": "images/enotary.jpg",
    "blurb": "What law practitioners need to know about the Rules for the E-Notary at a quick glance. A must-have for those in the notarial practice.",
    "image": "assets/images/rulesfortheenotary.png"
  },
  {
    "id": "b30",
    "title": "Seachange! Successor Generation",
    "author": "Ed Garcia",
    "category": "Inspirational",
    "year": 2020,
    "price": 350,
    "stock": -1,
    "isbn": "",
    "lang": "English",
    "img": "images/seachange.jpg",
    "blurb": "Prof. Ed Garcia reflects on electoral campaigns, social movements, and passing the baton to the next generation. A collection of essays written during a critical period in Philippine democracy.",
    "image": "assets/images/seachangesuccessorgeneration.png"
  },
  {
    "id": "b31",
    "title": "Defiant Hope!",
    "author": "Ed Garcia",
    "category": "Inspirational",
    "year": 2020,
    "price": 350,
    "stock": -1,
    "isbn": "",
    "lang": "English",
    "img": "images/defiant.jpg",
    "blurb": "Prof. Ed Garcia, distinguished university professor and one of the framers of the 1987 Constitution, began writing these essays during the height of the pandemic lockdown in 2020.",
    "image": "assets/images/defianthope.png"
  },
  {
    "id": "b32",
    "title": "Companions! XJ Narratives",
    "author": "Gemino H. Abad, L.F. Habito, Ed Garcia",
    "category": "Inspirational",
    "year": 2021,
    "price": 780,
    "stock": -1,
    "isbn": "9786218230057",
    "lang": "English",
    "img": "images/companions.jpg",
    "blurb": "The 400+ page book of essays presents the lives of former priests and seminarians of the Society of Jesus. In 2023, the book won the Gintong Aklat Award — Spiritual category.",
    "image": "assets/images/companionsxjnarratives.png"
  },
  {
    "id": "b33",
    "title": "In The Line of Fire Lectures",
    "author": "Joel Pablo Salud",
    "category": "Non-Fiction",
    "year": 2021,
    "price": 330,
    "stock": -1,
    "isbn": "9786218230118",
    "lang": "English",
    "img": "images/fire.jpg",
    "blurb": "The book is a collection of talks and lectures on journalism delivered in schools all over the country. It is envisioned as a guide for current and future journalists in the age of fake news.",
    "image": "assets/images/inthelineoffirelectures.png"
  },
  {
    "id": "b34",
    "title": "Servant Leader Leni Robredo",
    "author": "Ed Garcia",
    "category": "Biography",
    "year": 2022,
    "price": 570,
    "stock": 0,
    "isbn": "",
    "lang": "English",
    "img": "images/leni.jpg",
    "note": "Sold Out",
    "blurb": "This is the biography of former Vice-President Leni Robredo as written by Constitutional framer Prof. Ed Garcia. Features articles written by Bam Aquino, Dean Mel Sta. Maria, Philip Dy, Aika Robredo; poems by Fr. Albert Alejo, SJ, Jim Pascual Agustin, Gemino H. Abad, and more.",
    "image": "assets/images/servantleaderlenirobredo.png"
  },
  {
    "id": "b35",
    "title": "Mga Poon, Mga Piyon, Mga Pusong, Isang Pusong",
    "author": "Virgilio S. Almario",
    "category": "Poetry",
    "year": 2022,
    "price": 300,
    "stock": -1,
    "isbn": "9786218230194",
    "lang": "Filipino",
    "img": "images/poon.jpg",
    "blurb": "Koleksiyon ng mga bagong tula ng Pambansang Alagad ng Sining na si Virgilio Almario (a.k.a. Rio Alma) na isinulat niya bunga rin ng kanyang pakikilahok at pangangampanya sa hanay ng mga Kakampink.",
    "image": "assets/images/mgapoonmgapiyonmgapusongisangpusong.png"
  },
  {
    "id": "b36",
    "title": "The Mountain That Grew",
    "author": "Krip Yuson",
    "category": "Children's Literature",
    "year": 2022,
    "price": 420,
    "stock": -1,
    "isbn": "9786218230187",
    "lang": "English",
    "img": "images/mountain.jpg",
    "blurb": "Celebrated author Alfred \"Krip\" Yuson writes about a mountain that keeps growing and the people who attempt to scale it to discover what is behind the mystery. A timeless tale for both children and adults.",
    "image": "assets/images/themountainthatgrew.png"
  },
  {
    "id": "b37",
    "title": "Bloodred Dragonflies",
    "author": "Jim Pascual Agustin",
    "category": "Poetry",
    "year": 2022,
    "price": 450,
    "stock": -1,
    "isbn": "9781928476467",
    "lang": "English & Filipino",
    "img": "images/bloodred.jpg",
    "blurb": "This is Jim Pascual Agustin's first published work in South Africa. The volume contains a selection from three decades of work, including new poems and some recently translated versions of poems from the Filipino.",
    "image": "assets/images/bloodreddragonflies.png"
  },
  {
    "id": "b38",
    "title": "Artfully Speaking & Other Essays",
    "author": "Jerry R. Yapo",
    "category": "Non-Fiction",
    "year": 2022,
    "price": 390,
    "stock": -1,
    "isbn": "9786218230200",
    "lang": "English",
    "img": "images/artfully.jpg",
    "blurb": "A collection of essays by University of the Philippines Los Baños Associate Professor Jerry R. Yapo revealing his reflections on personal experiences, as well as his take on the subject of art. The book features art works by six Filipino artists.",
    "image": "assets/images/artfullyspeakingotheressays.png"
  },
  {
    "id": "b39",
    "title": "Jose Corazon de Jesus: Mga Piling Tula",
    "editor": "Virgilio S. Almario",
    "category": "Poetry",
    "year": 2022,
    "price": 531,
    "stock": -1,
    "isbn": "9786218230224",
    "lang": "Filipino",
    "img": "images/corazon.jpg",
    "blurb": "Para sa ika-128 ng kaarawan ng \"pambansang makata ng bayan sa ika-20 na siglo,\" naglabas ang Pambansang Alagad ng Sining na si Virgilio S. Almario ng ikalawang edisyon ng aklat na \"Jose Corazon de Jesus: Mga Piling Tula.\" Laman ay higit pa sa 231 na pahina ng mga tula ni Huseng Batute.",
    "image": "assets/images/josecorazondejesusmgapilingtula.png"
  },
  {
    "id": "b40",
    "title": "Santelmo Issue 1",
    "author": "Various writers",
    "category": "Journal",
    "year": 2022,
    "price": 600,
    "stock": -1,
    "isbn": "29603536",
    "lang": "English & Filipino",
    "img": "images/s1.jpg",
    "issueNum": 1,
    "blurb": "National Artists Virgilio Almario and Gemino Abad are among the 63 writers whose works are featured in the first issue of Santelmo: Liwanag sa Dilim, released on June 30, 2022. Theme: \"Faith, Hope and Rebirth.\"",
    "image": "assets/images/santelmoissue1.png"
  },
  {
    "id": "b41",
    "title": "Santelmo Issue 2",
    "author": "Various writers",
    "category": "Journal",
    "year": 2022,
    "price": 600,
    "stock": 0,
    "isbn": "29603536",
    "lang": "English & Filipino",
    "img": "images/s2.jpg",
    "issueNum": 2,
    "note": "Sold Out",
    "blurb": "Santelmo Issue Number 2 builds on the theme of hope. It features a painting by National Artist for Music Ryan Cayabyab on the cover, and opens with a section devoted to literary translation.",
    "image": "assets/images/santelmoissue2.png"
  },
  {
    "id": "b42",
    "title": "Santelmo Issue 3",
    "author": "Various writers",
    "category": "Journal",
    "year": 2022,
    "price": 600,
    "stock": -1,
    "isbn": "29603536",
    "lang": "English & Filipino",
    "img": "images/s3.jpg",
    "issueNum": 3,
    "blurb": "Santelmo Issue Number 3 contains poetry, fiction, reviews and essays in line with the theme \"Future Philippines.\" On the cover is artwork by Celeste Lecaroz. Includes short stories by Sarge Lacuesta, Lakambini Sitoy, and Che Sarigumba; poetry by Virgilio Almario, Marne Kilates, and Joi Barrientos; an essay on Rizal in Dapitan by Howie Severino; tributes to Richard Gappi and Ericson Acosta; and works by other award-winning Filipino writers.",
    "image": "assets/images/santelmoissue3.png"
  },
  {
    "id": "b43",
    "title": "Santelmo Issue 4",
    "author": "Various writers",
    "category": "Journal",
    "year": 2023,
    "price": 600,
    "stock": -1,
    "isbn": "29603536",
    "lang": "English & Filipino",
    "img": "images/s4.jpg",
    "issueNum": 4,
    "blurb": "Building on the success of the first three issues, the fourth issue continues to showcase the poems, short stories, articles and essays of the best Filipino writers. This issue includes a tribute to the late Lualhati Bautista.",
    "image": "assets/images/santelmoissue4.png"
  }
];
const AUTHORS = [
  {
    "name": "Virgilio S. Almario",
    "bio": "National Artist for Literature, also known as Rio Alma."
  },
  {
    "name": "Ed Garcia",
    "bio": "Constitutional framer, professor, and prolific author."
  },
  {
    "name": "Marvin B. Aceron",
    "bio": "Executive Publisher and author of Dog Country."
  },
  {
    "name": "Joel Pablo Salud",
    "bio": "Veteran journalist, editor, and fictionist."
  },
  {
    "name": "Che Sarigumba",
    "bio": "Award-winning journalist and novelist."
  },
  {
    "name": "Krip Yuson",
    "bio": "Noted author and poet, also known as Krip Yuson."
  },
  {
    "name": "Jim Pascual Agustin",
    "bio": "Acclaimed poet and translator."
  },
  {
    "name": "John Nery",
    "bio": "Veteran journalist and history author."
  },
  {
    "name": "Asuncion David Maramba",
    "bio": "Renowned editor and literary figure."
  },
  {
    "name": "Rene C. de Jesus",
    "bio": "Corporate executive and inspirational author."
  },
  {
    "name": "Ibarra M. Gonzalez, PhD",
    "bio": "Author and former Jesuit."
  },
  {
    "name": "Jerry R. Yapo",
    "bio": "Essayist and art critic."
  },
  {
    "name": "Emmanuel Quintos Velasco",
    "bio": "National Book Award-winning poet."
  },
  {
    "name": "Dulce Sanchez",
    "bio": "Editor and poet."
  },
  {
    "name": "Mike Doria",
    "bio": "Anthology editor and writer."
  },
  {
    "name": "Alma Anonas-Carpio",
    "bio": "Editor and literary writer."
  },
  {
    "name": "Noel Oliver Punzalan, JD",
    "bio": "Law professor and legal reference author."
  },
  {
    "name": "Shyanne T. Juan-Monera, JD",
    "bio": "Lawyer and legal reference author."
  },
  {
    "name": "RR Cagalingan",
    "bio": "Poet and editor."
  },
  {
    "name": "Various writers",
    "bio": "Anthologies and journals featuring the finest minds in Philippine literature."
  }
];
const TEAM = [
  {
    "name": "Celeste Lecaroz",
    "role": "President"
  },
  {
    "name": "Atty. Eldrige Marvin B. Aceron",
    "role": "Executive Publisher"
  },
  {
    "name": "Gay Ace Domingo",
    "role": "Marketing and Public Relations Head"
  },
  {
    "name": "Marx Kristian Segundo",
    "role": "Book Designer"
  },
  {
    "name": "Roxan Piaje",
    "role": "Marketing Assistant"
  },
  {
    "name": "Reymond Sambrano",
    "role": "Marketing Assistant, Web Developer"
  },
  {
    "name": "Edzel Frince Bual",
    "role": "Marketing Assistant, Web Developer"
  }
];
const EVENTS = [
  {
    "title": "Valentine's Donation Drive",
    "date": "2026-02-14",
    "type": "Outreach",
    "location": "Quezon City Public Library",
    "map": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3860.148672586482!2d121.04803847408132!3d14.64750067592869!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397b618b3c5831f%3A0xe08fd29cb0305f63!2sQuezon%20City%20Public%20Library!5e0!3m2!1sen!2sph!4v1770736620776!5m2!1sen!2sph"
  },
  {
    "title": "Philippine Book Festival 2026",
    "date": "2026-03-12",
    "type": "Book Fair",
    "location": "Megatrade Hall, SM Megamall",
    "map": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3861.2789262683973!2d121.05223857044979!3d14.58317574636838!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397c9aed7b13797%3A0x35daf238542b2320!2sMegatrade%20Hall!5e0!3m2!1sen!2sph!4v1770736516761!5m2!1sen!2sph"
  }
];

const App = (() => {
  const state = {
    page: document.body.dataset.page || 'catalog',
    theme: 'light',
    catalog: { search: '', genre: 'All', priceMin: '', priceMax: '' },
    eventType: 'All',
  };

  const el = {};

  const normalize = (value = '') => value.toString().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const slugify = (value = '') => value.toString().toLowerCase().replace(/[^a-z0-9]+/g, '');
  const priceFormat = (value) => new Intl.NumberFormat('en-PH', { maximumFractionDigits: 0 }).format(value);
  const debounce = (fn, wait = 300) => {
    let timer;
    return (...args) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => fn(...args), wait);
    };
  };
  const decodeEmail = (value) => value.split('').reverse().join('');
  const esc = (value = '') => String(value).replace(/[&<>"']/g, (m) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\'':'&#39;'}[m]));
  const initials = (name = '') => name.split(/\s+/).filter(Boolean).map((part) => part[0]).slice(0, 2).join('');

  const icons = {
    menu: '<svg viewBox="0 0 24 24"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>',
    search: '<svg viewBox="0 0 24 24"><path d="M10 4a6 6 0 104.472 10.007l4.26 4.26 1.415-1.414-4.26-4.26A6 6 0 0010 4zm0 2a4 4 0 110 8 4 4 0 010-8z"/></svg>',
    close: '<svg viewBox="0 0 24 24"><path d="M18.3 5.71 12 12l6.3 6.29-1.41 1.42L10.59 13.4l-6.3 6.31-1.41-1.42L9.18 12 2.88 5.71 4.29 4.29l6.3 6.31 6.3-6.31z"/></svg>',
    theme: '<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 100 18 9 9 0 000-18zm0 2v14a7 7 0 010-14z"/></svg>',
    chevron: '<svg viewBox="0 0 24 24"><path d="M9.29 6.71 13.59 11l-4.3 4.29 1.42 1.42L16.42 11l-5.71-5.71z"/></svg>',
    up: '<svg viewBox="0 0 24 24"><path d="M12 5l7 7-1.41 1.41L13 8.83V19h-2V8.83l-4.59 4.58L5 12z"/></svg>',
    book: '<svg viewBox="0 0 24 24"><path d="M6 4h12a2 2 0 012 2v12a2 2 0 01-2 2H6a3 3 0 010-6h12V6H6a1 1 0 000 2h10v2H6a3 3 0 010-6z"/></svg>',
    mail: '<svg viewBox="0 0 24 24"><path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4-8 5-8-5V6l8 5 8-5z"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path d="M12 2a5 5 0 00-5 5c0 3.87 5 11 5 11s5-7.13 5-11a5 5 0 00-5-5zm0 7a2 2 0 110-4 2 2 0 010 4z"/></svg>',
    calendar: '<svg viewBox="0 0 24 24"><path d="M7 2h2v2h6V2h2v2h3a2 2 0 012 2v14a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2h3V2zm13 8H4v10h16V10z"/></svg>',
    filter: '<svg viewBox="0 0 24 24"><path d="M3 5h18l-7 8v5l-4 1v-6L3 5z"/></svg>',
  };

  const imagePath = (book) => book.image || `assets/images/${slugify(book.title)}.png`;

  const shell = () => `
    <header class="topbar" id="topbar" role="banner">
      <button class="topbar-burger" id="burgerBtn" aria-label="Open navigation" aria-expanded="false">${icons.menu}</button>
      <a class="topbar-brand" href="index.html" aria-label="San Anselmo Publications home">
        <img class="topbar-logo" src="assets/images/logo.png" alt="San Anselmo Publications logo" loading="eager" decoding="async" onerror="this.src='assets/images/logo.png'">
        <div>
          <div class="topbar-brand-name">San Anselmo Publications, Inc.</div>
          <div class="topbar-brand-sub">Preserving the Filipino Intellect</div>
        </div>
      </a>
      <a class="topbar-center" href="index.html" aria-label="Catalog"><span class="topbar-center-name" id="topbarCenterName">San Anselmo Publications</span></a>
      <div class="topbar-right">
        <button id="mobileSearchBtn" class="mobile-search-btn" type="button" aria-label="Open search">${icons.search}</button>
        <div class="topbar-search" id="searchWrap">
          ${icons.search}
          <input id="searchInput" type="search" placeholder="Search publications" autocomplete="off" spellcheck="false" aria-label="Search publications">
          <button class="clear-btn" id="searchClear" type="button" aria-label="Clear search">×</button>
          <div class="search-predictions" id="searchPredictions" aria-live="polite"></div>
        </div>
        <button class="tb-icon" id="themeToggle" type="button" aria-label="Toggle dark mode" aria-pressed="false">${icons.theme}</button>
        <button class="tb-icon filter-wrap" id="genreFilterBtn" type="button" aria-haspopup="true" aria-expanded="false" aria-label="Open filters">${icons.filter}</button>
      </div>
    </header>
    <div class="burger-backdrop" id="burgerBackdrop"></div>
    <nav class="burger-menu" id="burgerMenu" aria-label="Main navigation" aria-hidden="true">
      <div class="bm-section">Catalog</div>
      <a class="bm-btn" data-nav-link href="index.html">${icons.book} All Publications</a>
      <div class="bm-section">About</div>
      <a class="bm-btn" data-nav-link href="about.html">${icons.book} About Us</a>
      <a class="bm-btn" data-nav-link href="team.html">${icons.book} Our Team</a>
      <a class="bm-btn" data-nav-link href="authors.html">${icons.book} Authors</a>
      <div class="bm-section">Community</div>
      <a class="bm-btn" data-nav-link href="events.html">${icons.calendar} News & Events</a>
      <a class="bm-btn" data-nav-link href="contact.html">${icons.mail} Contact Us</a>
      <a class="bm-btn" data-nav-link href="order.html">${icons.filter} How to Order</a>
    </nav>
    <main class="main-content" id="mainContent"><div class="section-inner" id="pageContent"></div></main>
    <dialog class="site-dialog" id="bookDialog">
      <div class="modal-close"><button class="modal-close-btn" id="dialogClose" type="button" aria-label="Close dialog">${icons.close}</button></div>
      <div class="modal-body" id="dialogBody"></div>
    </dialog>
    <button class="back-to-top" id="backToTop" type="button" aria-label="Back to top">${icons.up}</button>
  `;

  const setTheme = (theme) => {
    state.theme = theme;
    document.body.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('sap-theme', theme);
    el.themeToggle?.setAttribute('aria-pressed', String(theme === 'dark'));
  };

  const initTheme = () => {
    const saved = localStorage.getItem('sap-theme');
    const preferred = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    setTheme(saved || preferred);
  };

  const closeMenus = () => {
    el.burgerMenu?.classList.remove('open');
    el.burgerBackdrop?.classList.remove('show');
    el.burgerBtn?.classList.remove('open');
    el.burgerBtn?.setAttribute('aria-expanded', 'false');
    el.burgerMenu?.setAttribute('aria-hidden', 'true');
    el.genreDropdown?.classList.remove('show');
    el.genreFilterBtn?.setAttribute('aria-expanded', 'false');
  };

  const currentLocation = window.location.pathname.split('/').pop() || 'index.html';

  const renderPage = () => {
    const page = state.page;
    let html = '';
    if (page === 'catalog') html = renderCatalogPage();
    if (page === 'about') html = renderAboutPage();
    if (page === 'team') html = renderTeamPage();
    if (page === 'authors') html = renderAuthorsPage();
    if (page === 'events') html = renderEventsPage();
    if (page === 'contact') html = renderContactPage();
    if (page === 'order') html = renderOrderPage();
    el.pageContent.innerHTML = html;
  };

  const renderCatalogPage = () => {
    const categories = ['All', ...new Set(BOOKS.map((b) => b.category))];
    return `
      <section class="content-section active">
        <div class="page-header">
          <div class="page-eyebrow">Independent Publishing / Catalog</div>
          <h1 class="page-title">San Anselmo <span class="accent">Publications</span></h1>
          <div class="page-subtitle">Preserving the Filipino intellect through books, journals, and public memory.</div>
        </div>
        <div class="filter-bar">
          <div class="filter-label">Genres</div>
          <div class="genre-tags" id="genreTags">${categories.map((cat) => `<button class="genre-tag${cat === 'All' ? ' active' : ''}" type="button" data-genre="${esc(cat)}">${esc(cat)}</button>`).join('')}</div>
        </div>
        <div class="filter-dropdown" id="genreDropdown" aria-label="Advanced filters">
          <div class="f-row"><label for="priceMin">Price min</label><input class="f-input" id="priceMin" type="number" inputmode="numeric" min="0" placeholder="0"></div>
          <div class="f-row"><label for="priceMax">Price max</label><input class="f-input" id="priceMax" type="number" inputmode="numeric" min="0" placeholder="9999"></div>
          <button class="f-reset" type="button" id="resetFilters">Reset filters</button>
        </div>
        <div id="catalogGrid" aria-live="polite"></div>
      </section>`;
  };

  const bookCard = (book) => {
    const author = book.author || book.editor || 'San Anselmo Publications';
    const available = book.stock < 0 || book.stock > 0;
    return `
      <article class="book-card" tabindex="0" role="button" data-book-id="${book.id}" aria-label="Open ${esc(book.title)}">
        <div class="book-cover-wrap">
          <img class="book-cover-img" src="${imagePath(book)}" alt="${esc(book.title)} cover" loading="lazy" decoding="async" onerror="this.src='assets/images/logo.png'">
        </div>
        <div class="book-meta-area">
          <div class="book-title-txt">${esc(book.title)}</div>
          <div class="book-author-txt">${esc(author)}</div>
          <div class="book-price-txt">₱${priceFormat(book.price)}</div>
          <div style="margin-top:.35rem"><span class="badge-label ${available ? 'badge-avail' : 'badge-unavail'}">${available ? 'Available' : 'Unavailable'}</span></div>
        </div>
      </article>`;
  };

  const renderCatalogGrid = () => {
    const q = normalize(state.catalog.search);
    const min = state.catalog.priceMin === '' ? -Infinity : Number(state.catalog.priceMin);
    const max = state.catalog.priceMax === '' ? Infinity : Number(state.catalog.priceMax);
    const filtered = BOOKS.filter((book) => {
      const searchable = normalize([book.title, book.author || '', book.editor || '', book.category, book.blurb || '', book.lang || '', book.isbn || ''].join(' '));
      const matchesQ = !q || searchable.includes(q);
      const matchesGenre = state.catalog.genre === 'All' || normalize(book.category) === normalize(state.catalog.genre);
      const matchesPrice = book.price >= min && book.price <= max;
      return matchesQ && matchesGenre && matchesPrice;
    });
    if (!filtered.length) {
      el.catalogGrid.innerHTML = '<div class="no-results"><div class="nr-icon">📚</div><h3>No books found</h3><p>Try a different search term or clear one of the filters.</p></div>';
      return;
    }
    const groups = filtered.reduce((acc, book) => {
      (acc[book.category] ||= []).push(book);
      return acc;
    }, {});
    const order = [...new Set(BOOKS.map((book) => book.category))].filter((cat) => groups[cat]?.length);
    const fragment = document.createDocumentFragment();
    order.forEach((category) => {
      const section = document.createElement('section');
      section.className = 'shelf-section';
      section.innerHTML = `
        <div class="shelf-header"><h2 class="shelf-cat-title">${esc(category)}</h2><div class="shelf-count">${groups[category].length} item${groups[category].length === 1 ? '' : 's'}</div></div>
        <div class="shelf-wrap"><div class="shelf-row-books">${groups[category].map(bookCard).join('')}</div><div class="shelf-plank"></div></div>`;
      fragment.appendChild(section);
    });
    el.catalogGrid.replaceChildren(fragment);
  };

  const renderAboutPage = () => `
    <section class="content-section active">
      <div class="about-masthead">
        <div class="about-masthead-text">
          <h2>Independent publishing with an <em>editorial conscience</em>.</h2>
          <p>San Anselmo Publications builds a catalog of literature, criticism, journalism, history, and public memory that speaks to Filipino readers today.</p>
          <p>Rooted in clean design and serious editorial care, the imprint presents the work of writers, scholars, and advocates in a format that is both accessible and enduring.</p>
          <div class="about-award">Preserving the Filipino Intellect</div>
        </div>
        <div class="about-masthead-logo"><img src="assets/images/logo.png" alt="San Anselmo Publications logo" loading="eager" decoding="async" onerror="this.src='assets/images/logo.png'"></div>
      </div>
      <div class="stats-row"><div class="stat-item"><div class="stat-num">44</div><div class="stat-lbl">Titles</div></div><div class="stat-item"><div class="stat-num">20</div><div class="stat-lbl">Authors</div></div><div class="stat-item"><div class="stat-num">7</div><div class="stat-lbl">Team Members</div></div><div class="stat-item"><div class="stat-num">2</div><div class="stat-lbl">Events</div></div></div>
      <div class="about-section"><h3 class="about-sec-heading">Mission</h3><p>To publish serious, readable, and carefully designed books and journals that preserve intellectual life, support public discourse, and keep literature in active conversation with Philippine realities.</p></div>
      <div class="about-section"><h3 class="about-sec-heading">Editorial approach</h3><p>The press prioritizes clarity, integrity, and archival value. Every title is presented with a consistent visual identity and a simple reading path that works on desktop and mobile alike.</p></div>
    </section>`;

  const renderTeamPage = () => `
    <section class="content-section active">
      <div class="page-header"><div class="page-eyebrow">About / Team</div><h1 class="page-title">Our <span class="accent">Team</span></h1><div class="page-subtitle">The people behind the press, design, marketing, and web.</div></div>
      <div class="team-grid">${TEAM.map((member) => `<article class="team-card"><div class="team-avatar">${esc(initials(member.name))}</div><div class="team-name">${esc(member.name)}</div><div class="team-role">${esc(member.role)}</div></article>`).join('')}</div>
    </section>`;

  const openAuthor = (name) => {
    const author = AUTHORS.find((item) => item.name === name);
    if (!author) return;
    const titles = BOOKS.filter((book) => normalize(book.author || '') === normalize(name) || normalize(book.editor || '') === normalize(name));
    el.dialogBody.innerHTML = `
      <div class="am-header">
        <div class="am-avatar">${esc(initials(name))}</div>
        <div><div class="am-name">${esc(author.name)}</div><div class="am-bio">${esc(author.bio || '')}</div></div>
      </div>
      <div class="am-books">${titles.map((book) => `<article class="book-card" data-book-id="${book.id}" tabindex="0" role="button"><div class="book-cover-wrap"><img class="book-cover-img" src="${imagePath(book)}" alt="${esc(book.title)} cover" loading="lazy" decoding="async" onerror="this.src='assets/images/logo.png'"></div><div class="book-meta-area"><div class="book-title-txt">${esc(book.title)}</div><div class="book-author-txt">${esc(book.author || book.editor || '')}</div><div class="book-price-txt">₱${priceFormat(book.price)}</div></div></article>`).join('')}</div>`;
    document.body.classList.add('no-scroll');
    el.bookDialog.showModal();
  };

  const renderAuthorsPage = () => `
    <section class="content-section active">
      <div class="page-header"><div class="page-eyebrow">Catalogue / Authors</div><h1 class="page-title">Featured <span class="accent">Authors</span></h1><div class="page-subtitle">Writers, editors, and thinkers behind the imprint.</div></div>
      <div class="author-grid">${AUTHORS.map((author) => `<article class="author-row" data-author-name="${esc(author.name)}" role="button" tabindex="0"><div><div class="author-row-name">${esc(author.name)}</div><div class="author-row-bio">${esc(author.bio || '')}</div></div><div class="author-row-count">${BOOKS.filter((book) => normalize(book.author || '') === normalize(author.name) || normalize(book.editor || '') === normalize(author.name)).length} titles</div><div class="author-row-arrow">${icons.chevron}</div></article>`).join('')}</div>
    </section>`;

  const renderEventsPage = () => {
    const types = ['All', ...new Set(EVENTS.map((event) => event.type))];
    return `
      <section class="content-section active">
        <div class="page-header"><div class="page-eyebrow">Community / Events</div><h1 class="page-title">News &amp; <span class="accent">Events</span></h1><div class="page-subtitle">Upcoming activities, book fairs, and community outreach.</div></div>
        <div class="events-filter-row"><div class="events-filter-lbl">Type</div>${types.map((type) => `<button class="evt-filter-btn${type === 'All' ? ' active' : ''}" type="button" data-event-filter="${esc(type)}">${esc(type)}</button>`).join('')}</div>
        <div class="events-list" id="eventsList">${renderEventCards(EVENTS)}</div>
      </section>`;
  };

  const renderContactPage = () => `
    <section class="content-section active">
      <div class="page-header"><div class="page-eyebrow">Contact / Support</div><h1 class="page-title">Contact <span class="accent">Us</span></h1><div class="page-subtitle">Reach the editorial and public relations desk.</div></div>
      <div class="contacts-full">
        <article class="contact-card"><div class="contact-icon-wrap">${icons.mail}</div><div><div class="contact-name">Public Relations</div><div class="contact-role">Email, press releases, and partnership inquiries</div><div class="contact-links"><a class="contact-link" href="mailto:pr.sananselmo@gmail.com">${icons.mail}<span id="footerEmail"></span></a></div></div></article>
        <article class="contact-card"><div class="contact-icon-wrap">${icons.pin}</div><div><div class="contact-name">Office Location</div><div class="contact-role">Quezon City, Philippines</div><div class="contacts-map-wrap"><iframe loading="lazy" title="San Anselmo Publications map" src="https://www.google.com/maps?q=Quezon%20City%20Public%20Library&output=embed"></iframe></div></div></article>
      </div>
    </section>`;

  const renderOrderPage = () => `
    <section class="content-section active">
      <div class="page-header"><div class="page-eyebrow">How to Order</div><h1 class="page-title">Order <span class="accent">Guidelines</span></h1><div class="page-subtitle">Three simple steps to reserve or purchase titles.</div></div>
      <div class="order-steps">
        <article class="order-step"><div class="step-icon-wrap">${icons.book}</div><div class="step-num">01</div><div class="step-title">Choose a title</div><div class="step-desc">Browse the catalog, open a book card, and review the description, metadata, and availability.</div></article>
        <article class="order-step"><div class="step-icon-wrap">${icons.mail}</div><div class="step-num">02</div><div class="step-title">Send your request</div><div class="step-desc">Email the public relations desk with your selected titles and your contact details.</div></article>
        <article class="order-step"><div class="step-icon-wrap">${icons.pin}</div><div class="step-num">03</div><div class="step-title">Confirm pickup or delivery</div><div class="step-desc">Coordinate the final handoff, payment, and delivery arrangement with the team.</div></article>
      </div>
    </section>`;

  const bindGlobalEvents = () => {
    document.querySelector('.topbar')?.addEventListener('click', (event) => {
      if (event.target.closest('#burgerBtn')) toggleBurger();
      if (event.target.closest('#themeToggle')) toggleTheme();
      if (event.target.closest('#genreFilterBtn')) toggleGenre();
      if (event.target.closest('#backToTop')) window.scrollTo({ top: 0, behavior: 'smooth' });
      if (event.target.closest('#mobileSearchBtn')) toggleMobileSearch();
    });

    document.addEventListener('click', (event) => {
      if (!event.target.closest('.filter-wrap') && !event.target.closest('#genreDropdown')) closeGenre();
      if (!event.target.closest('#burgerMenu') && !event.target.closest('#burgerBtn')) closeBurger();
    });

    window.addEventListener('scroll', () => {
      document.getElementById('topbar')?.classList.toggle('scrolled', window.scrollY > 8);
      el.backToTop?.classList.toggle('show', window.scrollY > 400);
    }, { passive: true });

    el.dialogClose?.addEventListener('click', () => el.bookDialog.close());
    el.bookDialog?.addEventListener('click', (event) => { if (event.target === el.bookDialog) el.bookDialog.close(); });
    el.bookDialog?.addEventListener('close', () => document.body.classList.remove('no-scroll'));

    window.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeBurger();
        closeGenre();
      }
    });
  };

  const toggleTheme = () => setTheme(state.theme === 'dark' ? 'light' : 'dark');
  const toggleBurger = () => {
    const open = !el.burgerMenu.classList.contains('open');
    el.burgerMenu.classList.toggle('open', open);
    el.burgerBackdrop.classList.toggle('show', open);
    el.burgerBtn.classList.toggle('open', open);
    el.burgerBtn.setAttribute('aria-expanded', String(open));
    el.burgerMenu.setAttribute('aria-hidden', String(!open));
  };
  const closeBurger = () => {
    el.burgerMenu?.classList.remove('open');
    el.burgerBackdrop?.classList.remove('show');
    el.burgerBtn?.classList.remove('open');
    el.burgerBtn?.setAttribute('aria-expanded', 'false');
    el.burgerMenu?.setAttribute('aria-hidden', 'true');
  };
  const toggleGenre = () => {
    if (state.page !== 'catalog') return;
    el.genreDropdown?.classList.toggle('show');
    el.genreFilterBtn?.setAttribute('aria-expanded', String(el.genreDropdown?.classList.contains('show')));
  };
  const closeGenre = () => {
    el.genreDropdown?.classList.remove('show');
    el.genreFilterBtn?.setAttribute('aria-expanded', 'false');
  };
  const toggleMobileSearch = () => {
    if (!el.searchWrap) return;
    el.searchWrap.classList.toggle('mobile-open');
    if (el.searchWrap.classList.contains('mobile-open')) el.searchInput?.focus();
  };

  const openBook = (bookId) => {
    const book = BOOKS.find((item) => item.id === bookId);
    if (!book) return;
    const author = book.author || book.editor || 'San Anselmo Publications';
    const availability = (book.stock < 0 || book.stock > 0) ? '<span class="badge-label badge-avail">Available</span>' : '<span class="badge-label badge-unavail">Unavailable</span>';
    el.dialogBody.innerHTML = `
      <div class="bk-det-grid">
        <div><img class="det-cover" src="${imagePath(book)}" alt="${esc(book.title)} cover" loading="eager" decoding="async" onerror="this.src='assets/images/logo.png'"></div>
        <div>
          <div class="det-eyebrow">${esc(book.category)}</div>
          <h2 class="det-title">${esc(book.title)}</h2>
          <div class="det-author">${esc(author)}</div>
          <div class="det-meta-grid">
            <div><div class="det-meta-label">Year</div><div class="det-meta-value">${esc(book.year || '')}</div></div>
            <div><div class="det-meta-label">Language</div><div class="det-meta-value">${esc(book.lang || '—')}</div></div>
            <div><div class="det-meta-label">ISBN</div><div class="det-meta-value">${esc(book.isbn || '—')}</div></div>
            <div><div class="det-meta-label">Availability</div><div class="det-meta-value">${availability}</div></div>
          </div>
          <div class="det-desc">${esc(book.blurb || '')}</div>
          <div class="det-action-row"><div><div class="det-price-label">Price</div><div class="det-price-value">₱${priceFormat(book.price)}</div></div><button class="btn-primary" type="button" onclick="location.href='contact.html'">${icons.mail} Inquire</button></div>
        </div>
      </div>`;
    document.body.classList.add('no-scroll');
    el.bookDialog.showModal();
  };

  const bindCatalog = () => {
    const onSearch = debounce(() => {
      state.catalog.search = el.searchInput.value.trim();
      renderCatalogGrid();
      renderPredictions();
      el.searchClear.style.display = state.catalog.search ? 'block' : 'none';
    }, 300);

    el.searchInput.addEventListener('input', onSearch);
    el.searchInput.addEventListener('focus', renderPredictions);
    el.searchClear.addEventListener('click', () => {
      el.searchInput.value = '';
      state.catalog.search = '';
      el.searchClear.style.display = 'none';
      renderCatalogGrid();
      renderPredictions();
      el.searchInput.focus();
    });
    el.priceMin.addEventListener('input', debounce(() => { state.catalog.priceMin = el.priceMin.value; renderCatalogGrid(); }, 300));
    el.priceMax.addEventListener('input', debounce(() => { state.catalog.priceMax = el.priceMax.value; renderCatalogGrid(); }, 300));
    el.resetFilters.addEventListener('click', () => {
      state.catalog.genre = 'All';
      state.catalog.priceMin = '';
      state.catalog.priceMax = '';
      el.priceMin.value = '';
      el.priceMax.value = '';
      document.querySelectorAll('.genre-tag').forEach((tag) => tag.classList.toggle('active', tag.dataset.genre === 'All'));
      renderCatalogGrid();
    });
    el.genreTags.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-genre]');
      if (!btn) return;
      state.catalog.genre = btn.dataset.genre;
      document.querySelectorAll('.genre-tag').forEach((tag) => tag.classList.toggle('active', tag === btn));
      renderCatalogGrid();
    });
    el.catalogGrid.addEventListener('click', onCatalogActivate);
    el.catalogGrid.addEventListener('keydown', onCatalogActivate);
    renderCatalogGrid();
    renderPredictions();
  };

  const renderPredictions = () => {
    if (!el.searchPredictions || !el.searchInput) return;
    const q = normalize(el.searchInput.value.trim());
    if (!q) {
      el.searchPredictions.style.display = 'none';
      el.searchPredictions.innerHTML = '';
      return;
    }
    const matches = BOOKS.filter((book) => normalize([book.title, book.author || '', book.editor || '', book.category].join(' ')).includes(q)).slice(0, 6);
    el.searchPredictions.innerHTML = matches.length
      ? matches.map((book) => `<div class="pred-item" data-search-id="${book.id}"><div class="pred-title">${esc(book.title)}</div><div class="pred-meta">${esc(book.author || book.editor || '')} · ${esc(book.category)}</div></div>`).join('')
      : '<div class="pred-item"><div class="pred-title">No matches</div></div>';
    el.searchPredictions.style.display = 'block';
    el.searchPredictions.onclick = (event) => {
      const row = event.target.closest('[data-search-id]');
      if (!row) return;
      const book = BOOKS.find((item) => item.id === row.dataset.searchId);
      if (!book) return;
      el.searchInput.value = book.title;
      state.catalog.search = book.title;
      renderCatalogGrid();
      openBook(book.id);
    };
  };

  const onCatalogActivate = (event) => {
    const card = event.target.closest('[data-book-id]');
    if (!card) return;
    if (event.type === 'keydown' && event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    openBook(card.dataset.bookId);
  };

  const onAuthorActivate = (event) => {
    const row = event.target.closest('[data-author-name]');
    if (!row) return;
    if (event.type === 'keydown' && event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    openAuthor(row.dataset.authorName);
  };

  const bindPageSpecific = () => {
    if (state.page === 'catalog') bindCatalog();
    if (state.page === 'authors') {
      document.querySelector('.author-grid')?.addEventListener('click', onAuthorActivate);
      document.querySelector('.author-grid')?.addEventListener('keydown', onAuthorActivate);
    }
    if (state.page === 'events') {
      document.querySelector('.events-filter-row')?.addEventListener('click', (event) => {
        const btn = event.target.closest('[data-event-filter]');
        if (!btn) return;
        state.eventType = btn.dataset.eventFilter;
        document.querySelectorAll('[data-event-filter]').forEach((item) => item.classList.toggle('active', item === btn));
        const list = EVENTS.filter((eventItem) => state.eventType === 'All' || eventItem.type === state.eventType);
        document.querySelector('#eventsList').innerHTML = renderEventCards(list);
      });
    }
    if (state.page !== 'catalog') {
      el.searchWrap.style.display = 'none';
      el.genreFilterBtn.style.display = 'none';
    }
  };

  const renderEventCards = (list) => list.map((event) => {
    const date = new Date(`${event.date}T00:00:00`);
    const month = date.toLocaleString('en-US', { month: 'short' }).toUpperCase();
    return `<article class="event-card" data-event-type="${esc(event.type)}"><div class="event-date-block"><div class="event-date-month">${month}</div><div class="event-date-day">${date.getDate()}</div><div class="event-date-year">${date.getFullYear()}</div></div><div class="event-info"><div class="event-type-badge">${esc(event.type)}</div><div class="event-title">${esc(event.title)}</div><div class="event-location">${esc(event.location)}</div></div><div class="event-map"><iframe loading="lazy" title="Map for ${esc(event.location)}" src="${esc(event.map)}"></iframe></div></article>`;
  }).join('') || '<div class="no-events">No events match this filter.</div>';

  const init = () => {
    try {
      initTheme();
      el.app = document.getElementById('app');
      el.app.innerHTML = shell();
      el.searchWrap = document.getElementById('searchWrap');
      el.searchInput = document.getElementById('searchInput');
      el.searchClear = document.getElementById('searchClear');
      el.searchPredictions = document.getElementById('searchPredictions');
      el.themeToggle = document.getElementById('themeToggle');
      el.genreFilterBtn = document.getElementById('genreFilterBtn');
      el.genreDropdown = document.getElementById('genreDropdown');
      el.burgerBtn = document.getElementById('burgerBtn');
      el.burgerMenu = document.getElementById('burgerMenu');
      el.burgerBackdrop = document.getElementById('burgerBackdrop');
      el.backToTop = document.getElementById('backToTop');
      el.bookDialog = document.getElementById('bookDialog');
      el.dialogBody = document.getElementById('dialogBody');
      el.dialogClose = document.getElementById('dialogClose');
      el.pageContent = document.getElementById('pageContent');

      el.themeToggle.addEventListener('click', () => toggleTheme());
      bindGlobalEvents();
      renderPage();
      bindPageSpecific();

      document.getElementById('footerEmail') && (document.getElementById('footerEmail').textContent = decodeEmail('moc.liamg@omlesnas.rp'));
      document.getElementById('mobileSearchBtn')?.addEventListener('click', toggleMobileSearch);
    } catch (error) {
      console.error('San Anselmo Publications init failed:', error);
      const host = document.getElementById('app');
      if (host) host.innerHTML = '<div class="no-results"><div class="nr-icon">⚠️</div><h3>Something went wrong</h3><p>Please refresh the page and try again.</p></div>';
    }
  };

  return { init };
})();

window.addEventListener('DOMContentLoaded', () => App.init());
