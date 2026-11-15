export type ArticleSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type KnowledgeArticle = {
  slug: string;
  title: string;
  description: string;
  category: "Basis" | "WordPress" | "Prestaties" | "Beveiliging" | "Beheer";
  readingTime: string;
  intro: string;
  sections: ArticleSection[];
};

export const knowledgeArticles: KnowledgeArticle[] = [
  {
    slug: "wat-is-webhosting",
    title: "Wat is webhosting?",
    description: "Lees wat webhosting is, hoe een server je website online houdt en waar je op moet letten voordat je een pakket kiest.",
    category: "Basis",
    readingTime: "6 minuten",
    intro: "Webhosting is de ruimte en techniek waarmee jouw website via internet bereikbaar wordt. Je huurt als het ware een plek op een server die dag en nacht is aangesloten op het netwerk.",
    sections: [
      {
        heading: "Wat gebeurt er op een hostingserver?",
        paragraphs: [
          "Een website bestaat uit bestanden, zoals teksten, afbeeldingen en programmacode. Bij een contentmanagementsysteem komt daar vaak een database bij. De hostingserver bewaart deze onderdelen en levert ze aan de browser van een bezoeker.",
          "Zodra iemand jouw domeinnaam intypt, zoekt het Domain Name System de juiste server. De server verwerkt het verzoek en stuurt de website terug. Hoe goed dat proces is ingericht, heeft invloed op bereikbaarheid, snelheid en veiligheid.",
        ],
      },
      {
        heading: "Wat zit er meestal in een hostingpakket?",
        paragraphs: ["De inhoud verschilt per provider en pakket. Vergelijk daarom niet alleen de maandprijs, maar ook wat je daarvoor krijgt en welke beperkingen gelden."],
        bullets: [
          "Opslag voor websitebestanden, databases en vaak e-mail.",
          "Een beheeromgeving voor domeinen, databases en instellingen.",
          "Ondersteuning voor de techniek die jouw website nodig heeft.",
          "Voorzieningen voor SSL, back-ups en beveiliging.",
          "Een duidelijke hoeveelheid dataverkeer en servercapaciteit.",
        ],
      },
      {
        heading: "Hosting is geen eenmalige aankoop",
        paragraphs: [
          "Een hostingpakket is een doorlopende dienst. De provider onderhoudt de infrastructuur, maar jij blijft verantwoordelijk voor de inhoud en het beheer van je website. Bij managed hosting neemt de provider meer technische taken over, maar de precieze verantwoordelijkheden verschillen.",
          "Kijk vooraf naar de verlengprijs, opzegvoorwaarden en mogelijkheden om later op te schalen. Zo voorkom je dat een aantrekkelijke instapprijs de hele beslissing bepaalt.",
        ],
      },
    ],
  },
  {
    slug: "welke-webhosting-heb-ik-nodig",
    title: "Welke webhosting heb ik nodig?",
    description: "Bepaal stap voor stap welk type webhosting past bij jouw website, bezoekers, technische kennis en groeiplannen.",
    category: "Basis",
    readingTime: "7 minuten",
    intro: "De juiste hosting volgt uit jouw situatie, niet uit een algemene ranglijst. Een compacte bedrijfswebsite heeft andere prioriteiten dan een drukke webshop of een applicatie met maatwerk.",
    sections: [
      {
        heading: "Begin bij de website zelf",
        paragraphs: [
          "Noteer welke software je gebruikt, hoeveel websites je wilt beheren en hoeveel opslag je nu verbruikt. Kijk ook naar de verwachte groei. Voor WordPress zijn actuele PHP-versies, voldoende geheugen en goede caching belangrijk. Voor een statische website ligt de technische drempel vaak lager.",
          "Een webshop verwerkt meer dynamische verzoeken en heeft strengere eisen aan beschikbaarheid en back-ups. Kies in dat geval niet uitsluitend op het laagste tarief.",
        ],
      },
      {
        heading: "Bepaal hoeveel beheer je zelf wilt doen",
        paragraphs: ["Bij standaard webhosting beheer je meestal zelf je website, updates en gebruikersaccounts. De provider zorgt voor het onderliggende platform. Bij managed hosting kunnen updates, optimalisatie of extra ondersteuning zijn inbegrepen."],
        bullets: [
          "Heb je technische kennis en tijd voor onderhoud?",
          "Is Nederlandstalige of telefonische ondersteuning belangrijk?",
          "Wil je een testomgeving voordat je wijzigingen publiceert?",
          "Moet de leverancier kunnen helpen bij een verhuizing?",
        ],
      },
      {
        heading: "Vergelijk de totale kosten",
        paragraphs: [
          "Reken met de prijs na de eerste contractperiode en neem een domeinnaam, zakelijke e-mail of extra back-upopslag mee als die niet zijn inbegrepen. Controleer ook of bedragen inclusief of exclusief btw worden getoond.",
          "Maak uiteindelijk een shortlist van pakketten die technisch passen. Pas daarna is het zinvol om prijs, support en contractvoorwaarden naast elkaar te leggen.",
        ],
      },
    ],
  },
  {
    slug: "wat-is-wordpress-hosting",
    title: "Wat is WordPress-hosting?",
    description: "Ontdek wat WordPress-hosting anders maakt dan gewone webhosting en welke functies echt nuttig zijn.",
    category: "WordPress",
    readingTime: "7 minuten",
    intro: "WordPress-hosting is webhosting die is ingericht voor websites die met WordPress werken. Dat kan gaan om een geschikt serverplatform, maar ook om extra beheer en ondersteuning.",
    sections: [
      {
        heading: "WordPress draait ook op gewone webhosting",
        paragraphs: [
          "WordPress heeft PHP en een database nodig. Veel standaard hostingpakketten bieden die basis. De term WordPress-hosting zegt dus niet automatisch alles over de kwaliteit. Vraag welke optimalisaties en diensten daadwerkelijk zijn inbegrepen.",
          "Een installatieprogramma, caching en een testomgeving kunnen het beheer vergemakkelijken. Ze vervangen echter geen zorgvuldig updatebeheer en een goede beveiliging van gebruikersaccounts.",
        ],
      },
      {
        heading: "Het verschil zit in beheer en support",
        paragraphs: ["Bij managed WordPress-hosting kan de provider helpen met technische taken die specifiek bij WordPress horen. De exacte afbakening is belangrijk, want niet iedere provider lost problemen met thema’s of plug-ins op."],
        bullets: [
          "Wordt caching op server- of applicatieniveau aangeboden?",
          "Zijn er staging, automatische updates en herstelpunten?",
          "Helpt de support ook bij fouten binnen WordPress?",
          "Hoe vaak worden back-ups gemaakt en hoe zet je ze terug?",
        ],
      },
      {
        heading: "Kies op basis van jouw website",
        paragraphs: [
          "Voor een kleine blog kan een goed geconfigureerd standaardpakket volstaan. Bij een zakelijke website of webshop weegt deskundige ondersteuning vaak zwaarder. Meer beheer is vooral waardevol als je zelf geen updates, foutanalyse en prestatieoptimalisatie wilt uitvoeren.",
        ],
      },
    ],
  },
  {
    slug: "wat-is-shared-hosting",
    title: "Wat is shared hosting?",
    description: "Lees hoe shared hosting werkt, wat de voordelen zijn en wanneer een andere hostingvorm logischer is.",
    category: "Basis",
    readingTime: "5 minuten",
    intro: "Bij shared hosting gebruiken meerdere klanten dezelfde serverinfrastructuur. Iedere klant heeft een eigen afgeschermde omgeving, terwijl de provider de server en het basisbeheer verzorgt.",
    sections: [
      {
        heading: "Waarom shared hosting betaalbaar is",
        paragraphs: [
          "De kosten van hardware, netwerk en beheer worden over meerdere gebruikers verdeeld. Daardoor is shared hosting vaak geschikt voor een eerste website, portfolio, blog of compacte bedrijfssite. Je hoeft zelf geen besturingssysteem of webserver te onderhouden.",
          "De provider bepaalt grotendeels de technische omgeving. Dat maakt het gebruik eenvoudiger, maar geeft minder vrijheid voor afwijkende software of eigen serverinstellingen.",
        ],
      },
      {
        heading: "Let op capaciteit en fair use",
        paragraphs: ["Een pakket met veel opslag is niet automatisch sneller. De beschikbare rekenkracht, het geheugen en de manier waarop de provider capaciteit verdeelt zijn minstens zo belangrijk."],
        bullets: [
          "Controleer limieten voor processen, geheugen en databases.",
          "Lees wat onbeperkt dataverkeer precies betekent.",
          "Vraag hoe de provider pieken en misbruik afvangt.",
          "Controleer of je later eenvoudig kunt opschalen.",
        ],
      },
      {
        heading: "Wanneer is shared hosting niet genoeg?",
        paragraphs: [
          "Heb je volledige controle over de server nodig, een zware applicatie of structureel veel dynamische verzoeken, dan kan een VPS of een gespecialiseerd managed pakket beter passen. Laat de keuze door meetgegevens en technische eisen ondersteunen, niet alleen door bezoekersaantallen.",
        ],
      },
    ],
  },
  {
    slug: "wat-is-vps-hosting",
    title: "Wat is VPS-hosting?",
    description: "Een heldere uitleg van VPS-hosting, servervrijheid, beheer en de keuze tussen managed en unmanaged.",
    category: "Basis",
    readingTime: "7 minuten",
    intro: "Een Virtual Private Server is een afgeschermde virtuele server binnen een grotere infrastructuur. Je krijgt toegezegde capaciteit en vaak meer technische vrijheid dan bij shared hosting.",
    sections: [
      {
        heading: "Meer controle over de omgeving",
        paragraphs: [
          "Met een VPS kun je afhankelijk van het pakket eigen software installeren, services configureren en instellingen aanpassen. Dat is nuttig voor applicaties met specifieke afhankelijkheden of een afwijkende architectuur.",
          "De virtuele omgeving deelt nog steeds fysieke infrastructuur met anderen, maar de toegewezen rekenkracht en het geheugen zijn duidelijker afgebakend. Controleer welke garanties een provider werkelijk biedt.",
        ],
      },
      {
        heading: "Managed of unmanaged",
        paragraphs: ["Bij een unmanaged VPS ben jij verantwoordelijk voor het besturingssysteem, beveiligingsupdates, monitoring en herstel. Bij managed VPS-hosting neemt de provider een deel van dat werk over."],
        bullets: [
          "Wie installeert en controleert beveiligingsupdates?",
          "Is monitoring inbegrepen en wat gebeurt er bij een storing?",
          "Worden back-ups gemaakt en getest?",
          "Welke ondersteuning krijg je bij applicatieproblemen?",
        ],
      },
      {
        heading: "Niet automatisch de beste upgrade",
        paragraphs: [
          "Een VPS is geen universele oplossing voor een trage website. Slechte code, zware databasevragen of ontbrekende caching blijven ook op een grotere server bestaan. Analyseer eerst de oorzaak en kies daarna de juiste infrastructuur.",
        ],
      },
    ],
  },
  {
    slug: "wat-is-managed-hosting",
    title: "Wat is managed hosting?",
    description: "Lees welke taken een provider bij managed hosting overneemt en welke verantwoordelijkheden bij jou blijven.",
    category: "Beheer",
    readingTime: "6 minuten",
    intro: "Bij managed hosting neemt de provider afgesproken beheertaken uit handen. De term is echter niet gestandaardiseerd. Het contract bepaalt wat er precies wordt gedaan.",
    sections: [
      {
        heading: "Van platformbeheer tot applicatiebeheer",
        paragraphs: [
          "De meeste hostingproviders beheren de fysieke infrastructuur en het netwerk. Managed hosting kan verder gaan met updates van het besturingssysteem, beveiliging, monitoring, back-ups en ondersteuning van een applicatie zoals WordPress.",
          "Vraag daarom om een concrete lijst van werkzaamheden. ‘Volledig beheerd’ zonder nadere omschrijving is onvoldoende om diensten met elkaar te vergelijken.",
        ],
      },
      {
        heading: "Waar blijft jouw verantwoordelijkheid?",
        paragraphs: ["Ook bij managed hosting moet duidelijk zijn wie verantwoordelijk is voor inhoud, accounts, licenties en wijzigingen aan de website."],
        bullets: [
          "Wie beoordeelt of een update veilig kan worden uitgevoerd?",
          "Wie herstelt een conflict met een thema of plug-in?",
          "Hoe worden nieuwe gebruikers en rechten beheerd?",
          "Welke reactietijd geldt bij verschillende incidenten?",
        ],
      },
      {
        heading: "Wanneer is de meerprijs zinvol?",
        paragraphs: [
          "Managed hosting is vooral aantrekkelijk wanneer uitval of fout beheer direct gevolgen heeft voor je organisatie en je zelf niet over de juiste kennis beschikt. Vergelijk de meerprijs met de tijd en het risico die je zelf bespaart.",
        ],
      },
    ],
  },
  {
    slug: "wat-is-ssl",
    title: "Wat is SSL?",
    description: "Lees hoe SSL en HTTPS gegevens versleutelen, wat een certificaat wel doet en welke beveiliging nog meer nodig is.",
    category: "Beveiliging",
    readingTime: "6 minuten",
    intro: "SSL zorgt samen met het opvolgende TLS-protocol voor een versleutelde verbinding tussen de browser en de server. In de praktijk herken je dit aan HTTPS en het slotje in de browser.",
    sections: [
      {
        heading: "Wat doet een SSL-certificaat?",
        paragraphs: [
          "Een certificaat helpt bezoekers om versleuteld met jouw website te communiceren. Gegevens zoals formulierantwoorden en inloggegevens zijn daardoor onderweg minder eenvoudig af te luisteren of te wijzigen.",
          "De term SSL wordt nog veel gebruikt, maar moderne websites maken gebruik van TLS. Voor de keuze van hosting is vooral belangrijk dat certificaten correct worden uitgegeven, vernieuwd en toegepast.",
        ],
      },
      {
        heading: "SSL is geen volledige beveiliging",
        paragraphs: ["Een slotje betekent niet dat een website betrouwbaar of vrij van malware is. Het beveiligt de verbinding, niet de inhoud of de applicatie zelf."],
        bullets: [
          "Houd het CMS, thema en alle uitbreidingen bij.",
          "Gebruik unieke wachtwoorden en tweefactorauthenticatie.",
          "Beperk gebruikersrechten tot wat noodzakelijk is.",
          "Maak back-ups en controleer het terugzetten.",
        ],
      },
      {
        heading: "Controleer de praktische inrichting",
        paragraphs: [
          "Zorg dat alle pagina’s HTTPS gebruiken en dat HTTP correct wordt doorgestuurd. Vermijd gemengde inhoud, waarbij onderdelen nog via een onbeveiligde verbinding laden. Controleer bovendien dat subdomeinen en e-mail gerelateerde hostnames passend zijn afgedekt.",
        ],
      },
    ],
  },
  {
    slug: "hoe-werkt-een-domeinnaam",
    title: "Hoe werkt een domeinnaam?",
    description: "Van registratie tot DNS en e-mail: zo werkt een domeinnaam samen met je website en hosting.",
    category: "Basis",
    readingTime: "6 minuten",
    intro: "Een domeinnaam is het herkenbare adres van je website. De naam zelf bevat geen websitebestanden, maar verwijst via DNS naar de diensten die je gebruikt.",
    sections: [
      {
        heading: "Registreren is niet hetzelfde als hosten",
        paragraphs: [
          "Bij registratie krijg je het recht om een beschikbare domeinnaam voor een bepaalde periode te gebruiken. Je kunt de domeinnaam bij één partij registreren en de website bij een andere partij hosten.",
          "Voor een zakelijke website is het verstandig om de registratie op naam van de juiste eigenaar te zetten. Zorg ook dat je zelf toegang hebt tot het beheer en dat contactgegevens actueel blijven.",
        ],
      },
      {
        heading: "De rol van DNS",
        paragraphs: ["DNS-records verbinden je domein met websitehosting en e-mail. Een A- of AAAA-record verwijst vaak naar een serveradres, terwijl MX-records bepalen waar e-mail wordt afgeleverd."],
        bullets: [
          "Wijzig records alleen als je de gevolgen begrijpt.",
          "Noteer bestaande instellingen voordat je iets verandert.",
          "Houd rekening met doorlooptijd door caching.",
          "Controleer website én e-mail na een wijziging.",
        ],
      },
      {
        heading: "Denk aan verlenging en verhuizing",
        paragraphs: [
          "Zet automatische verlenging aan als dat past bij je beheer en controleer jaarlijks de kosten. Bij een verhuizing blijft de domeinnaam hetzelfde. Je verandert de verwijzing naar de nieuwe hosting, vaak nadat de website is overgezet en getest.",
        ],
      },
    ],
  },
];

export const additionalKnowledgeArticles: KnowledgeArticle[] = [
  {
    slug: "wat-is-dns",
    title: "Wat is DNS?",
    description: "DNS uitgelegd in gewone taal, met aandacht voor records, doorlooptijd en een veilige wijziging.",
    category: "Basis",
    readingTime: "6 minuten",
    intro: "DNS is het adressenboek van het internet. Het vertaalt domeinnamen naar technische verwijzingen, zodat browsers en mailservers de juiste bestemming vinden.",
    sections: [
      {
        heading: "Van domeinnaam naar bestemming",
        paragraphs: [
          "Wanneer je een website bezoekt, zoekt DNS de records die bij het domein horen. Die records kunnen naar een webserver, een mailserver of een andere dienst verwijzen. Zo hoeven gebruikers geen IP-adressen te onthouden.",
          "DNS bevindt zich vaak bij de registrar of hostingprovider, maar kan ook bij een aparte dienst worden beheerd. Belangrijk is dat je weet waar de actieve nameservers staan.",
        ],
      },
      {
        heading: "Veelgebruikte records",
        paragraphs: ["Je hoeft niet ieder recordtype uit het hoofd te kennen. Voor websitebeheer kom je vooral deze varianten tegen."],
        bullets: [
          "A en AAAA verwijzen naar IPv4- en IPv6-adressen.",
          "CNAME laat een naam naar een andere domeinnaam verwijzen.",
          "MX bepaalt welke servers e-mail ontvangen.",
          "TXT wordt onder andere gebruikt voor verificatie en e-mailbeveiliging.",
        ],
      },
      {
        heading: "Waarom een wijziging niet direct overal zichtbaar is",
        paragraphs: [
          "DNS-antwoorden worden tijdelijk opgeslagen. De Time To Live bepaalt hoe lang een antwoord in cache mag blijven. Daardoor kan een wijziging snel bij de ene gebruiker werken en later bij de andere.",
          "Maak voor een verhuizing een overzicht van bestaande records en test daarna zowel de website als de e-mail. Verwijder oude records pas wanneer duidelijk is dat ze niet meer nodig zijn.",
        ],
      },
    ],
  },
  {
    slug: "hosting-en-google",
    title: "Hoe belangrijk is hosting voor Google?",
    description: "Ontdek hoe hosting via snelheid, bereikbaarheid en techniek bijdraagt aan SEO, zonder overdreven claims.",
    category: "Prestaties",
    readingTime: "7 minuten",
    intro: "Hosting is geen aparte knop waarmee je hoger in Google komt. De technische kwaliteit van je hosting kan wel bijdragen aan een snelle, bereikbare en goed crawlbare website.",
    sections: [
      {
        heading: "De indirecte rol van serverprestaties",
        paragraphs: [
          "Een trage serverreactie vergroot de tijd voordat een browser met het laden van de pagina kan beginnen. Dat kan de gebruikerservaring verslechteren en invloed hebben op meetgegevens zoals Largest Contentful Paint.",
          "De uiteindelijke snelheid hangt ook af van afbeeldingen, scripts, lettertypen, caching en de opbouw van de website. Een sneller pakket lost slechte frontend-optimalisatie niet vanzelf op.",
        ],
      },
      {
        heading: "Bereikbaarheid en crawlen",
        paragraphs: ["Als een website regelmatig onbereikbaar is, kunnen bezoekers en zoekmachines tegen fouten aanlopen. Stabiele hosting en goede monitoring helpen dat risico te verkleinen."],
        bullets: [
          "Zorg dat belangrijke pagina’s een correcte HTTP-status teruggeven.",
          "Voorkom onnodige redirects en serverfouten.",
          "Controleer of de server pieken in verkeer aankan.",
          "Gebruik monitoring om storingen tijdig op te merken.",
        ],
      },
      {
        heading: "Kijk verder dan hostingclaims",
        paragraphs: [
          "Een provider die ‘SEO-hosting’ aanbiedt, garandeert geen hogere positie. Kies hosting op aantoonbare technische geschiktheid en besteed daarna aandacht aan inhoud, interne links, indexeerbaarheid en gebruikerservaring.",
        ],
      },
    ],
  },
  {
    slug: "website-snelheid-verbeteren",
    title: "Hoe verbeter je de snelheid van een website?",
    description: "Een praktische aanpak om laadtijd te meten, oorzaken te vinden en verbeteringen gecontroleerd door te voeren.",
    category: "Prestaties",
    readingTime: "8 minuten",
    intro: "Website sneller maken begint met meten. Verbeter niet op basis van aannames, maar zoek welk onderdeel de laadtijd werkelijk vertraagt.",
    sections: [
      {
        heading: "Meet een representatieve pagina",
        paragraphs: [
          "Test de homepage, maar ook een drukbezochte landingspagina of productpagina. Gebruik veldgegevens als die beschikbaar zijn en voer laboratoriumtests onder vergelijkbare omstandigheden uit.",
          "Noteer niet alleen een totaalscore. Kijk naar de serverreactie, het grootste zichtbare element, de totale downloadgrootte en scripts die de browser blokkeren.",
        ],
      },
      {
        heading: "Werk van grootste oorzaak naar kleinste",
        paragraphs: ["Zo haal je verbeteringen uit de onderdelen die de meeste vertraging veroorzaken, in plaats van losse optimalisatietricks te verzamelen."],
        bullets: [
          "Verklein en comprimeer afbeeldingen met passende afmetingen.",
          "Beperk externe scripts en verwijder ongebruikte code.",
          "Gebruik caching die past bij de website en de server.",
          "Optimaliseer databasevragen en zware plug-ins.",
          "Laad alleen lettertypevarianten die je werkelijk gebruikt.",
        ],
      },
      {
        heading: "Controleer functionaliteit na iedere wijziging",
        paragraphs: [
          "Caching, uitgestelde scripts en gecombineerde bestanden kunnen onverwachte problemen veroorzaken. Test formulieren, navigatie, winkelwagentjes en inloggen voordat je een wijziging definitief maakt.",
          "Bewaar meetresultaten en voer grote aanpassingen eerst in een testomgeving uit. Zo blijft duidelijk welke verandering een verbetering heeft opgeleverd.",
        ],
      },
    ],
  },
  {
    slug: "overstappen-van-hostingprovider",
    title: "Wanneer moet je overstappen van hostingprovider?",
    description: "Herken echte redenen voor een hostingverhuizing en bereid een overstap zonder vermijdbare onderbreking voor.",
    category: "Beheer",
    readingTime: "8 minuten",
    intro: "Overstappen is zinvol als je huidige hosting structureel niet meer past. Een eenmalige storing of een hogere prijs alleen vertelt niet het hele verhaal.",
    sections: [
      {
        heading: "Onderscheid incidenten van structurele problemen",
        paragraphs: [
          "Terugkerende bereikbaarheidsproblemen, onvoldoende capaciteit, ontbrekende techniek of support die niet past kunnen redenen zijn om te verhuizen. Leg eerst vast welk probleem je wilt oplossen en controleer of de nieuwe provider dat aantoonbaar beter ondersteunt.",
          "Soms ligt de oorzaak in de website zelf. Verhuizen zonder analyse kan hetzelfde probleem meenemen naar een duurder pakket.",
        ],
      },
      {
        heading: "Bereid de verhuizing voor",
        paragraphs: ["Maak een inventaris voordat je iets opzegt. Zo voorkom je dat onderdelen zoals mailboxen, cronjobs of een subdomein worden vergeten."],
        bullets: [
          "Maak een volledige back-up van bestanden en databases.",
          "Noteer DNS-records, e-mailinstellingen en certificaten.",
          "Controleer de benodigde PHP- en databaseversies.",
          "Test de website op de nieuwe omgeving.",
          "Plan de DNS-wijziging en houd de oude omgeving tijdelijk actief.",
        ],
      },
      {
        heading: "Controleer voordat je opzegt",
        paragraphs: [
          "Wacht met opzeggen tot de website en e-mail op de nieuwe omgeving correct werken. Controleer formulieren, inloggen, betalingen en geautomatiseerde taken. Bewaar daarna nog een controleerbare back-up van de oude omgeving.",
        ],
      },
    ],
  },
  {
    slug: "hostingcontract-controleren",
    title: "Waar moet je op letten bij een hostingcontract?",
    description: "Controleer looptijd, verlenging, tarieven, opzegging en serviceafspraken voordat je hosting afsluit.",
    category: "Beheer",
    readingTime: "7 minuten",
    intro: "De aanbieding op een verkooppagina is slechts een deel van de overeenkomst. De voorwaarden bepalen wat je na de eerste periode betaalt en welke hulp je kunt verwachten.",
    sections: [
      {
        heading: "Bereken de kosten over meerdere perioden",
        paragraphs: [
          "Kijk naar het totaalbedrag voor de eerste looptijd en naar het tarief daarna. Controleer of de prijs exclusief btw is, welke betaalperiode geldt en of domein, e-mail of migratie apart worden berekend.",
          "Een lange looptijd kan financieel aantrekkelijk zijn, maar vermindert je flexibiliteit. Maak daarom een afweging op basis van zekerheid, prijs en verwachte groei.",
        ],
      },
      {
        heading: "Lees de serviceafspraken",
        paragraphs: ["Marketingtermen als onbeperkt, gratis en managed vragen om een nadere omschrijving. Zoek de feitelijke voorwaarden en beperkingen."],
        bullets: [
          "Wat is de opzegtermijn en hoe zeg je op?",
          "Welke fair-use- of capaciteitslimieten gelden?",
          "Wat dekt de geld-terugregeling precies?",
          "Welke ondersteuning is op welke tijden beschikbaar?",
          "Wie is verantwoordelijk voor back-ups en herstel?",
        ],
      },
      {
        heading: "Bewaar een actuele versie",
        paragraphs: [
          "Download of bewaar de overeenkomst en het pakketoverzicht dat bij je bestelling hoort. Noteer ook de datum van je prijscontrole. Zo kun je latere wijzigingen objectief vergelijken.",
        ],
      },
    ],
  },
  {
    slug: "hosting-vs-websiteontwikkeling",
    title: "Wat is het verschil tussen hosting en websiteontwikkeling?",
    description: "Lees waar de verantwoordelijkheid van de hostingprovider stopt en het werk van een webbouwer begint.",
    category: "Basis",
    readingTime: "6 minuten",
    intro: "Hosting houdt de technische omgeving beschikbaar. Websiteontwikkeling gaat over het ontwerpen, bouwen en verbeteren van de website die op die omgeving draait.",
    sections: [
      {
        heading: "Twee samenwerkende disciplines",
        paragraphs: [
          "De hostingprovider levert serverruimte, netwerk en een beheeromgeving. De webbouwer werkt aan structuur, ontwerp, functionaliteit, content en prestaties van de website zelf.",
          "Die rollen overlappen soms. Een trage website kan bijvoorbeeld door de serverreactie én door grote afbeeldingen worden vertraagd. Goede samenwerking voorkomt dat probleemoplossing tussen partijen blijft hangen.",
        ],
      },
      {
        heading: "Wie lost welk probleem op?",
        paragraphs: ["De precieze verdeling hangt af van je contract, maar dit onderscheid helpt bij het stellen van de juiste vraag."],
        bullets: [
          "Serverstoring of netwerkprobleem: meestal de hostingprovider.",
          "Fout na een plug-in-update: meestal websitebeheer of de webbouwer.",
          "Trage database of servercapaciteit: gezamenlijke analyse.",
          "Nieuwe functionaliteit of vormgeving: websiteontwikkeling.",
        ],
      },
      {
        heading: "Houd toegang en eigenaarschap geregeld",
        paragraphs: [
          "Zorg dat duidelijk is wie toegang heeft tot hosting, domein en website. Gebruik waar mogelijk accounts op naam van de organisatie en beperk rechten voor externe specialisten. Leg ook vast wie back-ups controleert en updates uitvoert.",
        ],
      },
    ],
  },
  {
    slug: "hoe-werken-back-ups",
    title: "Hoe werken back-ups?",
    description: "Lees wat een bruikbare websiteback-up bevat, waarom terugzetten moet worden getest en welke vragen je stelt.",
    category: "Beveiliging",
    readingTime: "7 minuten",
    intro: "Een back-up is een herstelbare kopie van belangrijke gegevens. Voor een dynamische website betekent dat meestal bestanden én een database. Alleen een kopie maken is niet genoeg.",
    sections: [
      {
        heading: "Een volledige en actuele kopie",
        paragraphs: [
          "Bepaal welke gegevens nodig zijn om je website volledig te herstellen. Denk aan uploads, configuratie, databases en eventueel e-mail. Controleer hoe vaak de back-up wordt gemaakt en hoeveel versies beschikbaar blijven.",
          "Bewaar niet alle back-ups uitsluitend binnen dezelfde omgeving. Een aparte locatie verkleint het risico dat een storing of accountprobleem ook de kopieën treft.",
        ],
      },
      {
        heading: "Terugzetten is de echte test",
        paragraphs: ["Een back-upproces kan groen lijken terwijl bestanden ontbreken of een database niet goed kan worden geïmporteerd. Test daarom periodiek het herstel in een afgeschermde omgeving."],
        bullets: [
          "Controleer de bewaartermijn en frequentie.",
          "Test een volledig herstel en een afzonderlijk bestand.",
          "Leg vast wie herstel uitvoert bij een incident.",
          "Maak voor grote updates een extra herstelpunt.",
        ],
      },
      {
        heading: "Back-ups zijn geen vervanging voor beveiliging",
        paragraphs: [
          "Met een back-up kun je herstellen, maar je voorkomt er geen aanval mee. Combineer back-ups met updates, sterke accounts, minimale rechten en monitoring. Noteer bovendien hoe recent de kopie is, zodat je weet welk gegevensverlies mogelijk is.",
        ],
      },
    ],
  },
  {
    slug: "wat-betekent-uptime",
    title: "Wat betekent uptime?",
    description: "Begrijp uptimepercentages, onderhoud, monitoring en het verschil tussen een belofte en gemeten beschikbaarheid.",
    category: "Beheer",
    readingTime: "6 minuten",
    intro: "Uptime beschrijft hoe lang een dienst beschikbaar is geweest. Een percentage alleen zegt weinig zonder meetperiode, meetmethode en duidelijke uitzonderingen.",
    sections: [
      {
        heading: "Van percentage naar praktijk",
        paragraphs: [
          "Een uptimepercentage wordt berekend over een bepaalde periode. Gepland onderhoud kan al dan niet meetellen. Lees daarom de definitie in de voorwaarden voordat je percentages van providers vergelijkt.",
          "Een website kan bovendien technisch bereikbaar zijn terwijl een belangrijk formulier of de database niet werkt. Goede monitoring controleert daarom meer dan alleen of de server antwoordt.",
        ],
      },
      {
        heading: "Monitoring en ondersteuning",
        paragraphs: ["Vraag hoe storingen worden ontdekt en wie actie onderneemt. Een hoog beloofd percentage is minder waardevol als niemand buiten kantooruren naar een melding kijkt."],
        bullets: [
          "Welke onderdelen worden gemonitord?",
          "Hoe wordt gepland onderhoud aangekondigd?",
          "Welke reactietijd geldt bij een storing?",
          "Krijg je een statusmelding of rapportage?",
        ],
      },
      {
        heading: "Beschikbaarheid past bij het risico",
        paragraphs: [
          "Voor een kleine informatieve site heeft een korte onderbreking andere gevolgen dan voor een webshop met continue transacties. Kies de technische inrichting en ondersteuning op basis van die impact, niet op basis van een marketingpercentage alleen.",
        ],
      },
    ],
  },
];

knowledgeArticles.push(...additionalKnowledgeArticles);

export const knowledgeCategories = ["Alles", "Basis", "WordPress", "Prestaties", "Beveiliging", "Beheer"] as const;

export function getKnowledgeArticle(slug: string) {
  return knowledgeArticles.find((article) => article.slug === slug);
}
