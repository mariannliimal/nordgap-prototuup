/* Inglise keel. Leht joonistatakse eesti keeles ja see fail tõlgib teksti enne, kui see ekraanile jõuab.
   Tootenimed, omadused ja riigid tulevad poe enda ingliskeelsetest andmetest (andmed-en.js), lehe tekst on siin sõnastikus.
   Kliendi kirjutatud tekst on märgitud data-oma ja seda ei tõlgita. Uue eestikeelse lause lisades lisa see ka siia. */
(() => {
  const EN = {
    "Safari ei kuula eesti keelt. Ava leht Chrome’is või kirjuta oma soov siia.": "Safari can’t listen in Estonian. Open the page in Chrome or type your request here.",
    "Lülita Maci seadetes sisse dikteerimine või kirjuta oma soov siia.": "Turn on Dictation in your Mac settings or type your request here.",
    "Lisa Exceli fail": "Add an Excel file",
    "Lisa Exceli või CSV-fail": "Add an Excel or CSV file",
    "Kirjuta kogus, lisa Exceli fail või ütle tellimus.": "Type a quantity, add an Excel file or say your order.",
    "Vana .xls-faili ei saa lugeda. Salvesta see Excelis .xlsx-failina.": "Old .xls files can’t be read. Save it in Excel as an .xlsx file.",
    "Faili ei saanud lugeda. Kopeeri read Excelist ja kleebi siia.": "The file couldn’t be read. Copy the lines from Excel and paste them here.",
    "Telli mitu toodet korraga, saada joonis või nimekiri ja saa pakkumine ettevõtte nimele.": "Order several products at once, send a drawing or a list and get a quote in your company’s name.",
    "Kirjuta kogus, kleebi nimekiri või ütle tellimus.": "Type a quantity, paste a list or say your order.",
    "Hinnapäring joonise järgi": "Quote from a drawing",
    "Edasimüüjale": "For resellers",
    "Hakka Nordgapi edasimüüjaks.": "Become a Nordgap reseller.",
    "Ärikliendi valikud": "Options for business customers",
    "Ärikliendile": "For business",
    "Kiirtellimus ärikliendile": "Quick order for business",
    "Peida": "Hide",
    "Mida soovid tellida?": "What would you like to order?",
    "Mida soovid veel lisada?": "What else would you like to add?",
    "Ütle toode oma sõnadega. Kui midagi jääb puudu, küsin üle.": "Say the product in your own words. If something is missing, I will ask.",
    "Ütle „lisa see tellimusse“.": "Say “add this to my order”.",
    "Leidsin mitu sobivat. Millist soovid?": "I found several matches. Which one would you like?",
    "Vajuta pildile või ütle, mitmes see on.": "Press a picture or say which one it is.",
    "Vajuta või ütle viimistluse nimi.": "Press or say the finish.",
    "Mitu tükki soovid?": "How many pieces would you like?",
    "Võid öelda ka meetrites, näiteks „30 meetrit“.": "You can also say metres, for example “30 metres”.",
    "Kas mõtlesid seda?": "Did you mean this one?",
    "Kuulsin:": "I heard:",
    "Saada vastus": "Answer",
    "Kirjuta": "Type",
    "Sirvi tooteid": "Browse products",
    "Ülevaade": "Review",
    "Andmed ja saatmine": "Details and sending",
    "Vaata tellimus üle": "Review order",
    "Kas soovid veel midagi?": "Would you like anything else?",
    "Ütle järgmine toode või „see on kõik“.": "Say the next product or “that’s all”.",
    "Tellimus on muudetud": "Your order has changed",
    "Kas tellimus on õige?": "Is your order correct?",
    "Ütle „jah“ või mida muuta, näiteks „eemalda ASP60“.": "Say “yes” or what to change, for example “remove ASP60”.",
    "eemalda ASP60": "remove ASP60",
    "Jah, edasi": "Yes, continue",
    "Otsin sobivat toodet": "Looking for a match",
    "Otsin ettevõtet äriregistrist": "Looking up the company in the business register",
    "Leidsin toodete andmetest": "From the product data",
    "Mis ettevõttele?": "For which company?",
    "Mis riiki tarnida?": "Which country should we deliver to?",
    "Mis aadressile tarnida?": "Which address should we deliver to?",
    "Mis on sinu nimi?": "What is your name?",
    "Mis on sinu e-posti aadress?": "What is your email address?",
    "Mis on sinu telefoninumber?": "What is your phone number?",
    "Kas saadan hinnapäringu?": "Shall I send the quote request?",
    "Ütle „ettevõte“ või „eraisik“.": "Say “company” or “private person”.",
    "Ütle „ettevõttesse“ või „mujale“.": "Say “company address” or “somewhere else”.",
    "Kas see on õige ettevõte?": "Is this the right company?",
    "Milline neist on õige?": "Which one is right?",
    "Ütle „jah“ või vajuta ettevõttele.": "Say “yes” or press the company.",
    "Vajuta ettevõttele või ütle, mitmes see on.": "Press the company or say which one it is.",
    "Sellist ettevõtet registrist ei leidnud": "No such company in the register",
    "Ütle nimi uuesti või kirjuta see.": "Say the name again or type it.",
    "Ütle nimi või registrikood. Aadressi leian äriregistrist.": "Say the name or registry code. I will find the address in the business register.",
    "Kasuta seda nime": "Use this name",
    "Vaata andmed üle. Saatmiseks ütle „saada“ või vajuta nuppu.": "Check the details. To send, say “send” or press the button.",
    "Ütle „saada“ või vajuta nuppu.": "Say “send” or press the button.",
    "Ütle ees- ja perekonnanimi.": "Say your first and last name.",
    "Ütle näiteks „mari ätt firma punkt ee“. Vajadusel paranda kirjutades.": "For example, say “mary at company dot com”. Correct it by typing if needed.",
    "Kui sa numbrit lisada ei soovi, ütle „jäta vahele“.": "If you would rather not give a number, say “skip”.",
    "Ütle tänav, linn ja sihtnumber.": "Say the street, city and postcode.",
    "Ütle riigi nimi.": "Say the country.",
    "Ütle oma nimi uuesti.": "Say your name again.",
    "Aadress ei ole veel täielik. Paranda see siin.": "The address is not complete yet. Correct it below.",
    "Ütle number uuesti või „jäta vahele“.": "Say the number again or “skip”.",
    "nimi": "name",
    "telefon": "phone",
    "riik": "country",
    "saada": "send",
    "20 tükki": "20 pieces",
    "nimi@ettevote.ee": "name@company.com",
    "Mikrofon selles vaates ei tööta. Kirjuta oma soov või vaata, kuidas rääkimine käib.": "The microphone does not work in this view. Type your request or watch how speaking works.",
    // Päis, menüü, jalus
    'Liigu sisu juurde': 'Skip to content', 'Nordgap, avaleht': 'Nordgap, home', 'Peamenüü': 'Main menu', 'Menüü': 'Menu', 'Sulge menüü': 'Close menu', 'Üles': 'Top',
    'Tooted': 'Products', 'Lahendused': 'Solutions', 'Hinnapäring': 'Get a quote', 'Edasimüüjatele': 'For resellers', 'Tarneriik': 'Deliver to', 'Otsi nime või tootekoodi järgi': 'Search by name or code',
    'Hind ja pakkumine': 'Prices and quotes', 'Valitud tooted': 'Selected products', 'Kontakt': 'Contact', 'Alumiiniumist varjuprofiilid ja põrandaliistud. Tarnime üle Euroopa.': 'Aluminium shadow gap profiles and skirting boards. Delivered across Europe.',
    'Meie teised brändid': 'Our other brands', 'Uksefurnituur': 'Door hardware', 'Peitlenguksed': 'Concealed frame doors', 'Tulekul': 'Coming soon', 'Nordhela, uksefurnituur, avaneb uues aknas': 'Nordhela, door hardware, opens in a new window',
    'Prototüüp, päringuid ei saadeta.': 'Prototype, no requests are sent.', 'Analüüs': 'Analysis (in Estonian)', 'Asukoht': 'Breadcrumb', 'Avaleht': 'Home',
    // Tooterühmad ja viimistlused
    'Laeprofiilid': 'Ceiling profiles', 'Seina- ja ukseprofiilid': 'Wall and door profiles', 'Põranda varjuprofiilid': 'Floor shadow gap profiles', 'Põrandaliistud': 'Skirting boards', 'Tarvikud': 'Accessories',
    'RAL-toon': 'RAL colour', 'Standard': 'Standard', 'Viimistlus': 'Finish', 'Kõik': 'All', 'Kõik viimistlused': 'All finishes', 'LED-kanaliga': 'With LED channel', 'LED-kanalita': 'Without LED channel',
    // Avaleht
    'Varjuprofiilid ja põrandaliistud': 'Shadow gap profiles and skirting boards', 'Varjuprofiil jätab lae või põranda äärde kitsa vuugi. Valgusjoone loomiseks vali LED-kanaliga profiil.': 'A shadow gap profile leaves a narrow gap along the ceiling or floor. For a line of light, choose a profile with an LED channel.',
    'Vaata tooteid': 'View products', 'Saada joonis või nimekiri': 'Send a drawing or list', 'Tarnime üle Euroopa.': 'Delivered across Europe.', 'LED-kanaliga laeprofiilid': 'Ceiling profiles with LED channel', 'Seinaprofiilid': 'Wall profiles',
    'Hämar minimalistlik eluruum: lae all jookseb valgusjoon, seinas on peened vuugid ja põranda kohal vari': 'Dim minimalist living space with a line of light below the ceiling, fine gaps in the wall and a shadow above the floor',
    'Vali sobiv profiil': 'Find the right profile', 'Tooterühm': 'Product group', 'Tooteid ei ole': 'No products', 'Võrdle lahendusi samas ruumis': 'Compare solutions in the same room',
    'Tavalised liistud': 'Standard mouldings', 'Lae- ja põrandaliistud katavad ühenduskohad seinaga.': 'Cornices and skirting boards cover the joints with the wall.', 'Varjuvuuk': 'Shadow gap', 'Liistu asemel jääb seina äärde kitsas varjujoon.': 'A narrow shadow line along the wall replaces the moulding.', 'Valgustatud varjuvuuk': 'Lit shadow gap', 'Vuuki peidetud LED-riba valgustab seina või põrandat.': 'An LED strip hidden in the gap lights the wall or floor.',
    'Vaata põrandaliiste': 'View skirting boards', 'Vaata laeprofiile': 'View ceiling profiles', 'Vaata põrandaprofiile': 'View floor profiles', 'Lae ääres': 'At the ceiling', 'Põranda ääres': 'At the floor', 'Lõige: seina ja lae ühenduskoht': 'Section: wall to ceiling joint', 'Lõige: seina ja põranda ühenduskoht': 'Section: wall to floor joint',
    'Varjuprofiilid ja liistud interjööris': 'Shadow gaps and skirting in interiors', 'Vali lahendus ja vaata, millised profiilid selleks sobivad.': 'Choose a solution and see which profiles suit it.', 'Populaarsed profiilid': 'Popular profiles', 'Vaata kõiki tooteid': 'View all products',
    'Vajad abi profiilide valimisel?': 'Need help choosing profiles?', 'Saada joonis, tabel või lühikirjeldus. Aitame valida profiilid ja arvutame vajaliku koguse.': 'Send a drawing, spreadsheet or short description. We help you choose the profiles and work out the quantities.', 'Saada joonis': 'Send a drawing', 'Eelistad kirjutada?': 'Prefer to write?', 'Pikk hele koridor seinaga tasa ustega': 'Long light corridor with doors flush with the wall',
    'Tarne ja maksmine': 'Delivery and payment', 'Kinnitame lõpliku hinna ja tarneaja pakkumises. Kui pakkumine sobib, saadame arve, mille saad tasuda pangaülekandega.': 'We confirm the final price and delivery time in the quote. If it suits you, we send an invoice that you can pay by bank transfer.', 'Eeldatav saatmiskulu': 'Estimated delivery cost', 'Selgub pakkumises': 'Confirmed in the quote', 'Arvutame selle sinu päringu järgi.': 'We calculate it from your request.',
    'Korduvad küsimused': 'Frequently asked questions', 'Kas eraisikud saavad tellida?': 'Can private customers order?', 'Jah, tooteid saavad tellida nii eraisikud kui ka ettevõtted.': 'Yes, both private customers and companies can order.', 'Kuidas maksta?': 'How do I pay?', 'Kui oled pakkumise kinnitanud, saadame sulle arve. Selle saad tasuda pangaülekandega.': 'Once you have accepted the quote, we send you an invoice. You can pay it by bank transfer.',
    'Kas varjuprofiili saab paigaldada juba viimistletud ruumi?': 'Can a shadow gap profile be installed in a finished room?', 'Süvistatav profiil paigaldatakse tavaliselt enne lõppviimistlust. Valmis ruumis võib olla vaja seina või lage osaliselt avada ja uuesti viimistleda.': 'Recessed profiles are usually installed before final finishing. In a finished room, part of the wall or ceiling may need to be opened and refinished.', 'Milline LED-riba profiili sobib?': 'Which LED strip fits the profile?', 'LED-riba valik sõltub profiili kanali laiusest ja valgustuslahendusest. Saada meile profiili kood ja aitame valida sobiva riba ning hajuti.': 'It depends on the width of the channel and the lighting you want. Send us the profile code and we help you choose the strip and diffuser.', 'Kas saan paigalduse kohta nõu?': 'Can I get installation advice?', 'Jah. Saada meile profiili kood või joonis ja kirjelda paigalduskohta.': 'Yes. Send us the profile code or a drawing and describe where it will be installed.',
    // Lahendused
    'Hõljuv lagi': 'Floating ceiling', 'Magamistuba, kus lae ja seina vahel jookseb valgusjoon': 'Bedroom with a line of light between ceiling and wall', 'Kitsas vuuk lae ja seina vahel jätab mulje, et lagi hõljub.': 'A narrow gap between ceiling and wall makes the ceiling appear to float.', 'Seina ja lae vahele jääb ühtlane vuuk. Ilma valguseta on see terav varjujoon, LED-kanaliga profiilis pehme valgus piki seina.': 'An even gap runs between wall and ceiling. Without light it is a sharp shadow line, with an LED channel it is a soft glow along the wall.',
    'Valgusjoon laes': 'Line of light in the ceiling', 'Köök, mille laes joonistab valgusjoon köögisaare kohale nurga': 'Kitchen with a line of light forming a corner above the island', 'Lakke süvistatud LED-riba jätab nähtavale ainult valgusjoone.': 'An LED strip recessed into the ceiling leaves only a line of light visible.', 'Eraldusprofiil paigaldatakse lae keskele kipsplaatide vahele. Nii saab lakke joonistada sirgeid jooni ja võrestikke.': 'The separating profile is installed between plasterboards in the middle of the ceiling. You can use it to draw straight lines and grids.',
    'Varjuvuuk põrandaliistu asemel': 'Shadow gap instead of skirting', 'Valge seina nurk, mille ja puitpõranda vahel on tume varjujoon': 'Corner of a white wall with a dark shadow line above the wooden floor', 'Põranda ja seina vahele jääb ühtlane varjujoon.': 'An even shadow line runs between floor and wall.', 'Põranda varjuprofiil asendab põrandaliistu. Seina alumine serv jääb sirgeks ja alumiinium kaitseb seda.': 'A floor shadow gap profile replaces the skirting board. The bottom edge of the wall stays straight and is protected by aluminium.',
    'Seinaga tasa uks': 'Door flush with the wall', 'Krohvitud sein, milles on samatasa peidetud uks': 'Plastered wall with a concealed flush door', 'Suletud uks jääb seinaga samale tasapinnale. Ukse ümber pole näha piirdeliiste.': 'When closed, the door sits level with the wall. There are no visible architraves around it.', 'Seina peiteprofiil moodustab kipsseina sisse varjuvuugi või seinaga tasa uksepiida. Uks ise ei kuulu profiili juurde.': 'The concealed wall profile forms a shadow gap or a flush door frame in a plasterboard wall. The door itself is not included.',
    'Niši ja seina valgustus': 'Niche and wall lighting', 'Vannituba, kus valgusjoon raamib duširuumi ja seinanišši': 'Bathroom with a line of light framing the shower and a wall niche', 'Valgusjoon raamib niši, peegli või seina.': 'A line of light frames a niche, mirror or wall.', 'LED-kanaliga profiil teeb ühenduskohast endast valgusallika. Niiske ruumi elektrilahenduse peab planeerima elektrik.': 'A profile with an LED channel turns the joint itself into a light source. Wiring in wet rooms must be planned by an electrician.',
    'Kitsas põrandaliist': 'Slim skirting board', 'Korteri seina alumine serv kitsa alumiiniumist põrandaliistuga': 'Bottom edge of an apartment wall with a slim aluminium skirting board', 'Kitsas alumiiniumliist katab seina ja põranda ühenduskoha.': 'A slim aluminium board covers the joint between wall and floor.', 'Alumiiniumist põrandaliist kinnitub peidetud klõpsuga. See sobib ka valmis ruumi, sest seina ei ole vaja avada.': 'The aluminium skirting board clicks into hidden fixings. It also suits finished rooms because the wall does not need to be opened.',
    'Vaata profiile': 'View profiles', 'Küsi nõu': 'Ask for advice', 'Sobivad profiilid': 'Suitable profiles', 'Teised lahendused': 'Other solutions', 'Vaata lahendust': 'View solution', 'Aitame leida sobiva mudeli.': 'We help you find the right model.',
    'Profiili valik sõltub lae ehitusest ja viimistlusest.': 'The right profile depends on how the ceiling is built and finished.', 'Profiili valik sõltub seina ja põranda ehitusest ja viimistlusest.': 'The right profile depends on how the wall and floor are built and finished.', 'Profiili valik sõltub seina ehitusest ja viimistlusest.': 'The right profile depends on how the wall is built and finished.',
    // Loend
    'Profiilid, põrandaliistud ja tarvikud': 'Profiles, skirting boards and accessories', 'Sordi': 'Sort', 'Soovitatud': 'Recommended', 'Soodsamad enne': 'Lowest price first', 'Selle nime või koodiga toodet ei leidnud. Kontrolli koodi või küsi nõu.': 'No product matches this name or code. Check the code or ask for advice.', 'Valitud filtritele ei vasta ükski toode. Muuda filtreid või küsi nõu.': 'No products match these filters. Change the filters or ask for advice.', 'Eemalda filtrid': 'Clear filters',
    'Foto lisandub': 'Photo to follow', 'Hind päringuga': 'Price on request', 'Lisa tellimusse': 'Add to order', 'Rohkem infot': 'More info', 'Peida info': 'Hide info', 'Ava tooteleht': 'Open product page', 'Vali enne viimistlus': 'Choose a finish first', 'Kirjuta kogus': 'Enter a quantity', 'Vali viimistlus': 'Choose finish', 'Vali RAL-toon': 'Choose RAL colour',
    // Tooteleht
    'Seda toodet ei ole valikus': 'This product is not in our range', 'Eelmine pilt': 'Previous image', 'Järgmine pilt': 'Next image', 'Foto lisandub. Mõõtjoonise saad müügist küsida.': 'Photo to follow. Ask our sales team for the technical drawing.', 'RAL-kood': 'RAL code', 'näiteks RAL 9010': 'e.g. RAL 9010', 'Vajalik kogupikkus (m)': 'Total length needed (m)', 'näiteks 18': 'e.g. 18', 'Kogus (tk)': 'Quantity (pcs)',
    'Hinnanguline kogusumma': 'Estimated total', 'Päring ei kohusta ostma. Enne pakkumise saatmist kontrollime saadavust ja tarneaega.': 'A request does not commit you to buy. We check availability and delivery time before sending the quote.', 'Küsi selle toote kohta nõu': 'Ask about this product', 'Andmed': 'Specifications', 'Liistu pikkus': 'Board length', 'Profiili pikkus': 'Profile length', 'Sobivad tarvikud': 'Matching accessories',
    'koos käibemaksuga': 'incl. VAT', 'käibemaksuta': 'excl. VAT', 'selgub pakkumises': 'confirmed in the quote', 'päringuga': 'on request', 'Lõikevaru ei ole arvestatud.': 'Cutting waste is not included.', 'Koos käibemaksuga, kui tellid ainult seda toodet.': 'Including VAT, if you order only this product.', 'Käibemaksuta, kui tellid ainult seda toodet.': 'Excluding VAT, if you order only this product.', 'Saatmiskulu sõltub riigist, kogusest ja pikkusest.': 'Delivery cost depends on country, quantity and length.', 'Vaata valitud tooteid': 'View selected products',
    'Alumiiniumist põrandaliist kinnitub seinale.': 'The aluminium skirting board fixes to the wall.', 'Kinnitused jäävad liistu taha peitu.': 'The fixings stay hidden behind the board.', 'Eritellimusel saad valida ka RAL-tooni.': 'Any RAL colour is available to order.',
    // Valitud tooted ja vormid
    'Sa pole veel tooteid valinud': 'You have not selected any products yet', 'Vali tooted või saada meile projekti kirjeldus. Aitame leida sobivad profiilid.': 'Choose products or send us a description of your project. We help you find the right profiles.', 'Küsi hinnapakkumist': 'Get a quote', 'kood täpsustamata': 'code not given', 'Eemalda': 'Remove', 'Hinnad on käibemaksuta.': 'Prices exclude VAT.', 'Lõpliku hinna ja tarneaja kinnitame pakkumises.': 'We confirm the final price and delivery time in the quote.', 'Arve saad tasuda pangaülekandega.': 'You can pay the invoice by bank transfer.', 'Summa on esialgne ja sisaldab käibemaksu. Kontrollime KMKR-numbri ja kinnitame käibemaksu pakkumises.': 'The total is an estimate and includes VAT. We check your VAT number and confirm the VAT in the quote.',
    'Kontaktandmed': 'Contact details', 'Kellele pakkumine teha?': 'Who is the quote for?', 'Eraisik': 'Private customer', 'Ettevõte': 'Company', 'Nimi': 'Name', 'E-post': 'Email', 'KMKR-number': 'VAT number', 'Linn ja sihtnumber': 'City and postcode', 'Telefon (valikuline)': 'Phone (optional)', 'Lisainfo (valikuline)': 'Additional information (optional)', 'Saada hinnapäring': 'Send request', 'Hinnapäring ei kohusta ostma. Vastame tavaliselt ühe tööpäeva jooksul.': 'A request does not commit you to buy. We usually reply within one working day.',
    'Mida soovid teada?': 'What would you like to know?', 'Tootekoodid ja kogused või projekti kirjeldus': 'Product codes and quantities, or a project description', 'Märgi ka ligikaudne kogupikkus ja viimistlus.': 'Please include the approximate total length and finish.', 'Näiteks ASP60, must, 120 m. Kui joonis on lisatud, võib see väli tühjaks jääda.': 'For example ASP60, black, 120 m. If you have added a drawing, you can leave this blank.', 'Lisa joonis või tootenimekiri. Kogused arvutame ise ja saadame pakkumise.': 'Add a drawing or product list. We work out the quantities and send you a quote.', 'Mille kohta küsid?': 'What is your request about?', 'Kogu projekt': 'The whole project', 'PDF, DWG, Excel või pilt': 'PDF, DWG, Excel or image', 'Lisa joonis või nimekiri': 'Add a drawing or list', 'Ettevõte (valikuline)': 'Company (optional)',
    'Vaade uksest vannituppa, kus vanni all on valgusjoon': 'View through a door into a bathroom with a line of light under the bath', 'Eelistad kirjutada? Saada päring aadressile': 'Prefer to write? Send your request to', 'Kopeeri aadress': 'Copy address', 'Kopeeritud': 'Copied', 'Kopeerimine ei õnnestunud': 'Could not copy', 'Soovid saada edasimüüjaks?': 'Want to become a reseller?',
    'See väli on vajalik.': 'This field is required.', 'Kontrolli e-posti aadressi.': 'Check the email address.', 'Lisa fail või kirjelda lühidalt, millist lahendust vajad.': 'Add a file or briefly describe what you need.', 'Vasta vähemalt ühele küsimusele, siis saame pakkumise teha.': 'Answer at least one question so that we can prepare a quote.', 'Päringut ei õnnestunud saata. Proovi uuesti või kirjuta aadressil sales@nordgap.com.': 'Your request could not be sent. Try again or write to sales@nordgap.com.',
    // Edasimüüjad ja tänu
    'Hakka Nordgapi edasimüüjaks': 'Become a Nordgap reseller', 'Meie valikus on lae-, seina- ja põrandaprofiilid ning põrandaliistud. Edasimüüjatele pakume koolitust, tootejooniseid ja fotosid.': 'Our range covers ceiling, wall and floor profiles and skirting boards. We offer resellers training, product drawings and photos.', 'Küsi koostöötingimusi': 'Ask about terms', 'Kirjuta aadressil': 'Write to', 'Valge seina nurk varjujoonega põranda kohal': 'Corner of a white wall with a shadow line above the floor', 'Kohalikud edasimüüjad': 'Local resellers',
    'Aitäh! Saime sinu hinnapäringu kätte.': 'Thank you! We have received your request.', 'Vastame e-posti teel, tavaliselt ühe tööpäeva jooksul.': 'We reply by email, usually within one working day.', 'See on prototüüp, päriselt päringut ei saadetud.': 'This is a prototype, so no request was actually sent.', 'Tagasi avalehele': 'Back to home',
    // Päringu abiline
    'Ei tea veel': 'Not sure yet', 'Lahendus': 'Solution', 'Milline tulemus sulle meeldib?': 'Which result do you like?', 'Võid valida mitu.': 'You can choose more than one.', 'Valgus': 'Light', 'Kas soovid ka valgust?': 'Would you like light as well?', 'LED-valgusega': 'With LED light', 'Ilma valguseta': 'Without light', 'Kogus': 'Quantity', 'Mitu meetrit umbes vaja on?': 'Roughly how many metres do you need?', 'Ligikaudne arv sobib. Täpse koguse arvutame ise.': 'A rough figure is fine. We work out the exact quantity.', 'Kuni 10 m': 'Up to 10 m', '10 kuni 50 m': '10 to 50 m', '50 kuni 200 m': '50 to 200 m', 'Üle 200 m': 'Over 200 m', 'Mis viimistlust soovid?': 'Which finish would you like?',
    'Aeg': 'Timing', 'Millal profiile vajad?': 'When do you need the profiles?', 'Kuu aja jooksul': 'Within a month', 'Kolme kuu jooksul': 'Within three months', 'Hiljem': 'Later', 'Fail ja märkused': 'File and notes', 'Kas sul on joonis või midagi lisada?': 'Do you have a drawing or anything to add?', 'Mõlemad on vabatahtlikud.': 'Both are optional.',
    'Kuidas soovid pakkumist küsida?': 'How would you like to request a quote?', 'Mul on joonis või nimekiri': 'I have a drawing or list', 'Lisa fail ja kontakt, valmis.': 'Add a file and your contact, done.', 'Aita mul valida': 'Help me choose', 'Lühikesed küsimused ükshaaval.': 'Short questions, one at a time.', 'Sinu päring': 'Your request', 'Toode': 'Product', 'Muuda': 'Change', 'Võimalikud profiilid': 'Possible profiles', 'Sobivust kontrollime enne pakkumist.': 'We check suitability before quoting.', 'Tagasi': 'Back', 'Viimane samm': 'Last step', 'Kuhu pakkumise saadame?': 'Where should we send the quote?', 'Sinu küsimus': 'Your question', 'Märkused': 'Notes', 'näiteks kas profiil sobib kipsseina': 'e.g. does the profile suit a plasterboard wall', 'näiteks ruumid, seina materjal või RAL-kood': 'e.g. rooms, wall material or RAL code', 'Lisa failid': 'Add files', 'Edasi': 'Next', 'Ma ei tea veel': "I'm not sure yet", 'Jäta vahele': 'Skip', 'Vasta mõnele lühikesele küsimusele. Mida sa veel ei tea, selgitame koos välja.': 'Answer a few short questions. Anything you are not sure about, we work out together.', 'Võid saata ka kirja aadressile': 'You can also write to',
    // Kiirtellimus
    'Kiirtellimus': 'Quick order', 'Kirjuta kogus sobiva viimistluse alla.': 'Enter a quantity under the finish you need.', 'Toode läheb kohe tellimusse.': 'The product goes straight to your order.', 'Saada e-postiga': 'Send by email', 'Telli koos tarvikutega': 'Order with accessories', 'Telli mitu viimistlust korraga': 'Order several finishes at once', 'Kirjuta kogused, need lähevad kohe tellimusse.': 'Enter quantities, they go straight to your order.', 'Tere!': 'Hello!', 'Palun hinnapakkumist nendele toodetele.': 'Please send a quote for these products.', 'Kleebi nimekiri siia, see on juba kopeeritud.': 'Paste the list here, it is already copied.', 'Nimekiri on kopeeritud, kleebi see e-kirja.': 'The list is copied, paste it into the email.', 'Kõik tooted': 'All products', 'Vaade': 'View', 'Pildid': 'Pictures', 'Tabel': 'Table', 'Kogus': 'Quantity', 'Tükkides': 'In pieces', 'Meetrites': 'In metres', 'Kleebi nimekiri': 'Paste a list', 'Töötlemata': 'Mill finish', 'Summa': 'Total', 'tk': 'pcs', 'Sinu nimekiri': 'Your list', 'Tarne lisandub': 'Delivery not included', 'Vaata üle ja saada': 'Review and send', 'Peida tarvikud': 'Hide accessories', 'Kirjuta arv': 'Enter a number', 'Eemalda otsing': 'Clear search', 'Lisa samad tooted': 'Add the same products',
    'Tootekoodid ja kogused': 'Product codes and quantities', 'Kontrolli nimekirja': 'Check the list', 'Ava CSV-fail': 'Open a CSV file', 'Kopeeri read Excelist või e-kirjast.': 'Copy the lines from Excel or an email.', 'Kui ühikut pole, loeme tükkidena.': 'Without a unit we read the number as pieces.', 'Kogus puudub': 'Quantity missing', 'Koodi ei leidnud': 'Code not found', 'Kleebi vähemalt üks rida koodi ja kogusega.': 'Paste at least one line with a code and quantity.', 'Kõik read on korras.': 'All lines are fine.', 'Kopeeri nimekiri': 'Copy list', 'Lisa veel tooteid': 'Add more products', 'ASP60 must 120 m\nASP60-NV must 12 tk\nAST22 valge 40': 'ASP60 black 120 m\nASP60-NV black 12 pcs\nAST22 white 40',
    // Räägitud tellimus
    'Käivitan mikrofoni': 'Starting the microphone', 'Luba mikrofon, kui brauser küsib.': 'Allow the microphone if the browser asks.', 'Näidis, mikrofon on väljas': 'Demo, the microphone is off', 'Selles keeles siin rääkida ei saa.': 'Speech is not available in this language here.', 'Näidis lõppes, tellimus on taastatud.': 'The demo has ended and your order is restored.', 'Kontrollin, kas mikrofoni saab kasutada.': 'Checking whether the microphone is available.', 'Mikrofon selles vaates ei tööta.': 'The microphone does not work in this view.', 'Kirjuta oma soov või vaata, kuidas rääkimine käib.': 'Type your request or see how speaking works.', 'Vaata näidist': 'Watch the demo',
    'Kirjelda oma sõnadega, mida vajad': 'Describe what you need in your own words', 'näiteks must põrandaliist 60 mm, 120 m': 'for example black skirting 60 mm, 120 m', 'Räägi': 'Speak', 'Kuulan': 'Listening', 'Mikrofon on väljas': 'The microphone is off', 'Jätka': 'Resume', 'Lõpeta': 'Stop', 'Sulge': 'Close', 'Ava': 'Open', 'Sirvi tooteid ja räägi samal ajal.': 'Browse the products and speak at the same time.', 'Ütle „lisa see tellimusse, 20 tk“ või küsi selle kohta.': 'Say “add this to my order, 20 pcs” or ask about it.', 'Tellimuses muudetud:': 'Basket updated:', 'Saad rääkida ja samal ajal tooteid vaadata.': 'You can speak and browse the products at the same time.', 'Küsi ka toodete kohta.': 'You can also ask about the products.', 'Kipsplaati mainitakse nende profiilide kirjelduses.': 'Plasterboard is mentioned in the descriptions of these profiles.', 'Toodete andmetes sellele vastust ei ole.': 'The product data does not answer this.', 'Sobivuse sinu materjaliga kinnitab Nordgap.': 'Nordgap confirms whether it suits your material.', 'Küsi Nordgapilt': 'Ask Nordgap',
    'Ütle tellimus': 'Say your order', 'Vajuta ja räägi': 'Press and speak', 'Kuulan, vajuta lõpetamiseks': 'Listening, press to stop', 'Või kirjuta': 'Or type', 'Kirjuta oma sõnadega': 'Type in your own words', 'lisa see tellimusse, 20 tk': 'add this to my order, 20 pcs', 'must põrandaliist 60 mm, 120 m': 'black skirting 60 mm, 120 m', 'Lisa': 'Add', 'Loen su soovi.': 'Reading your request.', 'Võta tagasi': 'Undo', 'Jäta välja': 'Leave out', 'Milline toode?': 'Which product?', 'Vali toode': 'Choose a product', 'Kogus, tk': 'Quantity, pcs', 'Eemaldatud': 'Removed', 'Seda tellimuses ei olnud': 'This was not in your order',
    'Toodet ei tundnud ära.': 'We did not recognise a product.', 'Ütle kood või kirjelda toodet, näiteks must põrandaliist 60 mm.': 'Say the code or describe it, for example black skirting 60 mm.', 'Veel ei ole lisatud, vali puuduv.': 'Not added yet, choose what is missing.', 'Lisatud tellimusse': 'Added to your order', 'Lisatud tellimusse:': 'Added to your order:', 'Tellimus muudetud:': 'Order updated:', 'Vaata tellimust': 'View order', 'Jätka valimist': 'Keep browsing', 'Kogust saad muuta, ütle näiteks „20 tükki“.': 'To change the quantity, say “20 pieces”.', 'Millist neist mõtlesid?': 'Which one did you mean?', 'Vajuta pildile või ütle „esimene“ või „teine“.': 'Press a picture or say “first” or “second”.', 'Vajuta või ütle viimistlus.': 'Press or say a finish.', 'Tellimus on tühi.': 'Your order is empty.', 'Viimane muudatus on tagasi võetud.': 'The last change has been undone.', 'Midagi pole tagasi võtta.': 'There is nothing to undo.', 'Mikrofoni ei saa kasutada.': 'The microphone is not available.', 'Kirjuta oma soov siia.': 'Type your request here.', 'AI võib eksida.': 'AI can make mistakes.', 'Vaata read enne saatmist üle.': 'Check the lines before you send.', 'Prototüüp mõistab lihtsaid lauseid.': 'The prototype understands simple sentences.', 'Päris lehel loeb neid AI.': 'On the real site, AI reads them.',
    // Ettevõtte andmed ja kordustellimus
    'Kontaktisik': 'Contact person', 'Muu riik': 'Other country', 'Riigi nimi': 'Country name', 'Kasutame sinu eelmise päringu andmeid': 'We use the details from your last request', 'Tarne': 'Delivery', 'Telefon': 'Phone', 'Muuda': 'Change', 'Muuda andmeid': 'Edit details', 'Kustuta andmed': 'Delete details', 'Ettevõtte nimi': 'Company name', 'Registrikood': 'Registration number', 'KMKR-number': 'VAT number', 'Registrikood või KMKR-number': 'Registration or VAT number', 'Otsi registrist': 'Search the register', 'nimi, registrikood või KMKR-number': 'name, registration or VAT number', 'Leitud ettevõtted': 'Companies found', 'Sisesta ise': 'Enter it yourself',
    'Näidis otsib väikesest valimist.': 'This demo searches a small sample.', 'Proovi Merko, Nordecon või FI01126502.': 'Try Merko, Nordecon or FI01126502.', 'Eesti ettevõtte leiad nime, teise EL-i riigi oma KMKR-numbri järgi.': 'Find an Estonian company by name, one from another EU country by VAT number.', 'Number kehtib, aga see riik nime ei avalda.': 'The number is valid, but this country does not share the name.', 'Sisesta nimi ise.': 'Enter the name yourself.', 'Prototüüp seda numbrit kontrollida ei saa.': 'The prototype cannot check this number.', 'Sisesta andmed ise.': 'Enter the details yourself.', 'Sellist ettevõtet ei leidnud.': 'No such company found.', 'Kontrolli nime või sisesta andmed ise.': 'Check the name or enter the details yourself.', 'Vali ettevõte loendist või sisesta andmed ise.': 'Choose a company from the list or enter the details yourself.',
    'Kuhu tarnida?': 'Where should we deliver?', 'Ettevõtte aadressile': 'To the company address', 'Mujale, näiteks objektile': 'Elsewhere, for example to the site', 'Tarneaadress': 'Delivery address', 'tänav, linn ja sihtnumber': 'street, city and postcode', 'Jäta andmed selles seadmes meelde, siis on järgmine päring kohe täidetud': 'Remember these details on this device, so your next request is already filled in', 'Lisa eelmise päringu tooted': 'Add products from your last request',
    // Kursor
    'Eemalda liistud': 'Remove mouldings', 'Lülita valgus sisse': 'Turn on the light', 'Pane liistud tagasi': 'Put mouldings back', 'Vaata toodet': 'View product', 'Mõõtjoonis': 'Technical drawing', 'Eelmine foto': 'Previous photo', 'Järgmine foto': 'Next photo',
  };
  Object.assign(EN, window.EN_ANDMED);
  for (const k of Object.keys(EN)) if (k.includes(' · ')) { EN[k.replace(' · ', ', ')] ??= EN[k].replace(' · ', ', '); if (/ mm$/.test(k)) EN[k.split(' · ')[0]] ??= EN[k].split(' · ')[0]; }

  const OSA = { liistu: ['board', 'boards'], liist: ['board', 'boards'], liiste: ['board', 'boards'], profiili: ['profile', 'profiles'], profiil: ['profile', 'profiles'], profiile: ['profile', 'profiles'], rulli: ['roll', 'rolls'], rull: ['roll', 'rolls'], rulle: ['roll', 'rolls'] };
  const tk = n => `${n} ${n === '1' ? 'pc' : 'pcs'}`, vaike = s => s.split(/(RAL)/).map(x => x === 'RAL' ? x : x.toLowerCase()).join('');
  const MUSTRID = [
    [/^(.*) - Nordgap prototüüp$/, (_, a) => `${t(a)} - Nordgap prototype`],
    [/^(\d+) (?:toode|toodet)$/, (_, n) => `${n} ${n === '1' ? 'product' : 'products'}`],
    [/^Näita (\d+) toodet$/, (_, n) => `Show ${n} ${n === '1' ? 'product' : 'products'}`],
    [/^[Hh]innad (koos käibemaksuga|käibemaksuta)$/, (m, a) => `${m[0] === 'H' ? 'Prices' : 'prices'} ${t(a)}`],
    [/^Tellimuses (\d+) rida, (\d+) tk$/, (_, n, m) => `${n} ${n === '1' ? 'line' : 'lines'} in your order, ${tk(m)}`], [/^(\d+) rida lisatud tellimusse\.$/, (_, n) => `${n} ${n === '1' ? 'line' : 'lines'} added to your order.`], [/^(\d+) rida vajab täpsustamist\.$/, (_, n) => `${n} ${n === '1' ? 'line needs' : 'lines need'} your attention.`], [/^(\d+) rida eelmisest päringust$/, (_, n) => `${n} ${n === '1' ? 'line' : 'lines'} from your last request`], [/^Lisa (\d+) rida tellimusse$/, (_, n) => `Add ${n} ${n === '1' ? 'line' : 'lines'} to order`], [/^(\d+) valitud$/, (_, n) => `${n} selected`], [/^Tarvikud \((\d+)\)$/, (_, n) => `Accessories (${n})`], [/^Käibemaksuta (.*)$/, (_, a) => `Excluding VAT ${a}`], [/^Toode, hind (.*)$/, (_, a) => `Product, price ${t(a)}`],
    [/^Ütle „(esimene|teine|kolmas|neljas|viies|kuues)“$/, (_, a) => `Say “${{ esimene: 'first', teine: 'second', kolmas: 'third', neljas: 'fourth', viies: 'fifth', kuues: 'sixth' }[a]}”`], [/^Ühe tüki pikkus on (.* m)\.$/, (_, a) => `One piece is ${a} long.`], [/^Seejärel täpsustame veel (\d+)\.$/, (_, n) => `Then ${n} more to clarify.`],
    [/^(\d+) tk$/, (_, n) => tk(n)], [/^(\d+) tk lisatud$/, (_, n) => `${tk(n)} added`],
    [/^Profiilid alates (.*)$/, (_, a) => `Profiles from ${t(a)}`], [/^alates (.*)$/, (_, a) => `from ${t(a)}`], [/^(.*\d.*)\/tk$/, (_, a) => `${a}/pc`],
    [/^(.*\/m) (koos käibemaksuga|käibemaksuta)$/, (_, a, b) => `${a} ${t(b)}`],
    [/^(.*), (hind päringuga|[\d\s.,]+ €\/tk|€[\d.,]+\/tk)$/, (_, a, b) => `${t(a)}, ${b === 'hind päringuga' ? 'price on request' : b.replace('/tk', '/pc')}`],
    [/^kokku (.* m)$/, (_, a) => `${a} in total`], [/^Kokku (.* m)\.$/, (_, a) => `${a} in total.`],
    [/^Viimistlus: (.*?)(\.?)$/, (_, a, p) => `Finish: ${t(a)}${p}`], [/^Tuba: (.*)$/, (_, a) => `Room: ${t(a)}`], [/^Otsing: (.*)$/, (_, a) => `Search: ${a}`], [/^Ruumis: (.*)$/, (_, a) => `In a room: ${t(a)}`], [/^Muuda: (.*)$/, (_, a) => `Change: ${t(a)}`],
    [/^Kohalik edasimüüja (.*)$/, (_, a) => `Local reseller ${a}`], [/^Kõik (.*)$/, (_, a) => `All ${t(a)}`], [/^Kuni (\d+) profiili$/, (_, n) => `Up to ${n} profiles`], [/^Sellest käibemaks (.*)$/, (_, a) => `Including ${a} VAT`],
    [/^Lisa tellimusse (.*)$/, (_, a) => `Add to order ${a}`], [/^(Foto|foto) (\d+)$/, (_, a, n) => `${a[0] === 'F' ? 'Photo' : 'photo'} ${n}`], [/^([Mm])õõtjoonis (\d+)$/, (_, a, n) => `${a === 'M' ? 'Technical' : 'technical'} drawing ${n}`], [/^Vähem$/, () => 'Fewer'], [/^Rohkem$/, () => 'More'], [/^Eemalda (.*)$/, (_, a) => `Remove ${a}`],
    [/^Päring puudutab lahendust „(.*)“\.$/, (_, a) => `Your request is about “${t(a)}”.`], [/^Päring puudutab toodet (.*)\.$/, (_, a) => `Your request is about ${t(a)}.`], [/^Vaatad toodet (\S+)\.$/, (_, a) => `You are viewing ${a}.`], [/^Toode (\S+)$/, (_, a) => `Product ${a}`], [/^Küsimus (.*)$/, (_, a) => `Question ${a}`],
    [/^(\d+) (profiili?|liistu?|rulli?) × (.* m) = (.* m)\.$/, (_, n, o, a, b) => `${n} ${OSA[o][n === '1' ? 0 : 1]} × ${a} = ${b}.`], [/^See ületab soovitud pikkust (.*) võrra\.$/, (_, a) => `This is ${a} more than you asked for.`],
    [/^Ühe (profiili|liistu|rulli) pikkus on (.* m)\.$/, (_, o, a) => `One ${OSA[o][0]} is ${a} long.`], [/^Müüme (profiile|liiste|rulle) täispikkuses\.$/, (_, o) => `We sell full-length ${OSA[o][1]}.`],
    [/^Saadaval on (.*)\.$/, (_, a) => { const l = a.replace(/ viimistlus$/, '').split(/, | ning | ja /).map(x => t(x)); return `Available in ${l.length > 1 ? l.slice(0, -1).join(', ') + ' and ' + l.at(-1) : l[0]}.`; }],
  ];
  const otse = s => { // terve lause või sõna
    if (Object.hasOwn(EN, s)) return EN[s];
    const S = s[0].toUpperCase() + s.slice(1); if (S !== s && Object.hasOwn(EN, S)) return vaike(EN[S]);
    for (const [m, f] of MUSTRID) if (m.test(s)) return s.replace(m, f);
  };
  function t(s) {
    if (!s || !/[a-zõäöüšž]/i.test(s)) return s;
    const x = otse(s); if (x !== undefined) return x;
    const l = s.split(/(?<=[.?!])\s+(?=[A-ZÕÄÖÜ„\d])/); if (l.length > 1) return l.map(t).join(' ');
    const o = s.split(', '); if (o.length > 1) return o.map(t).join(', ');
    const v = s.match(/^(\S+(?: \S+)?) (\d.*)$/); if (v && Object.hasOwn(EN, v[1])) return `${EN[v[1]]} ${t(v[2])}`; // omadus ja väärtus, näiteks „Kõrgus 60 mm“
    const k = s.match(/^(.*) ([A-Z][A-Z0-9_-]+)$/); if (k && Object.hasOwn(EN, k[1])) return `${EN[k[1]]} ${k[2]}`; // toote nimi ja kood
    return s;
  }

  const ATR = ['aria-label', 'placeholder', 'alt', 'title'], alg = new Map(), algAtr = []; // algne eestikeelne tekst, et keelt tagasi vahetada
  let keel = 'et';
  const oma = n => (n.nodeType === 1 ? n : n.parentElement)?.closest('[data-oma], script, style, textarea');
  const tekst = n => { if (oma(n)) return; const s = n.data, a = s.trim(); if (!a) return; const u = t(a.replace(/\s+/g, ' ')); if (u !== a) { n.data = s.replace(a, () => u); if (n.parentElement && !n.parentElement.closest('main')) alg.set(n, [s, n.data]); } };
  const atr = (n, k) => { const s = n.getAttribute(k); if (!s || n.closest('[data-oma]')) return; const u = t(s); if (u !== s) { n.setAttribute(k, u); if (!n.closest('main')) algAtr.push([n, k, s, u]); } };
  function kaik(juur) {
    if (juur.nodeType === 3) { tekst(juur); return; } if (juur.nodeType !== 1) return;
    const w = document.createTreeWalker(juur, 5); let n = juur;
    do { if (n.nodeType === 3) tekst(n); else ATR.forEach(k => n.hasAttribute(k) && atr(n, k)); } while ((n = w.nextNode()));
  }
  const vaatleja = new MutationObserver(l => l.forEach(m => m.type === 'childList' ? m.addedNodes.forEach(n => n.isConnected && kaik(n)) : m.type === 'attributes' ? atr(m.target, m.attributeName) : tekst(m.target)));
  window.KEEL = {
    get on() { return keel; }, get arv() { return keel === 'en' ? 'en-IE' : 'et'; },
    t: s => keel === 'en' ? t(s) : s,
    sea(k) {
      keel = k === 'en' ? 'en' : 'et'; document.documentElement.lang = keel; vaatleja.disconnect();
      if (keel === 'en') { kaik(document.body); vaatleja.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATR }); }
      else { alg.forEach(([enne, parast], n) => { if (n.isConnected && n.data === parast) n.data = enne; }); alg.clear(); algAtr.splice(0).forEach(([n, k, enne, parast]) => { if (n.isConnected && n.getAttribute(k) === parast) n.setAttribute(k, enne); }); }
    },
  };
})();
