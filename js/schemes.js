/* GovSchemes AI — Scheme Data & Rendering */

const schemesData = [
    {
        id: 'pm-kisan', role: 'farmer', eligibilityStatus: 'eligible',
        icon: '🌾', ministry: 'Agriculture', category: 'Income Support',
        name: { en: 'PM Kisan Samman Nidhi', ta: 'பிரதமர் கிசான் சம்மான் நிதி', hi: 'पीएम किसान सम्मान निधि' },
        desc: { en: 'Direct income support of ₹6,000/year to farmer families in 3 installments.', ta: 'விவசாய குடும்பங்களுக்கு ₹6,000/ஆண்டு நேரடி வருமான ஆதரவு.', hi: 'किसान परिवारों को ₹6,000/वर्ष प्रत्यक्ष आय सहायता।' },
        overview: { en: 'PM-KISAN provides income support to all landholding farmer families across the country to supplement their financial needs for procuring various inputs related to agriculture.', ta: 'PM-KISAN நாடு முழுவதும் உள்ள அனைத்து நிலம் வைத்திருக்கும் விவசாய குடும்பங்களுக்கு வருமான ஆதரவை வழங்குகிறது.', hi: 'PM-KISAN देश भर में सभी भूमिधारक किसान परिवारों को कृषि संबंधित विभिन्न आदानों की खरीद के लिए आय सहायता प्रदान करता है।' },
        benefits: { en: ['₹6,000 per year in 3 installments of ₹2,000', 'Direct bank transfer (DBT)', 'No middlemen involved', 'Covers all farmer families'], ta: ['₹2,000 வீதம் 3 தவணைகளில் ₹6,000', 'நேரடி வங்கி பரிமாற்றம்', 'இடைத்தரகர்கள் இல்லை', 'அனைத்து விவசாய குடும்பங்கள்'], hi: ['₹2,000 की 3 किस्तों में ₹6,000', 'प्रत्यक्ष बैंक हस्तांतरण', 'कोई बिचौलिया नहीं', 'सभी किसान परिवार'] },
        eligibility: { en: ['Must be a landholding farmer family', 'Valid Aadhaar card required', 'Bank account linked to Aadhaar', 'Not a government employee'], ta: ['நிலம் வைத்திருக்கும் விவசாய குடும்பம்', 'சரியான ஆதார் அட்டை', 'ஆதாருடன் இணைக்கப்பட்ட வங்கிக் கணக்கு', 'அரசு ஊழியர் அல்ல'], hi: ['भूमिधारक किसान परिवार', 'वैध आधार कार्ड', 'आधार से जुड़ा बैंक खाता', 'सरकारी कर्मचारी नहीं'] },
        documents: { en: ['Aadhaar Card', 'Land ownership records', 'Bank passbook', 'Mobile number'], ta: ['ஆதார் அட்டை', 'நில உடைமை பதிவுகள்', 'வங்கி பாஸ்புக்', 'மொபைல் எண்'], hi: ['आधार कार्ड', 'भूमि स्वामित्व रिकॉर्ड', 'बैंक पासबुक', 'मोबाइल नंबर'] },
        applyUrl: 'https://pmkisan.gov.in'
    },
    {
        id: 'pm-fasal-bima', role: 'farmer', eligibilityStatus: 'eligible',
        icon: '🛡️', ministry: 'Agriculture', category: 'Insurance',
        name: { en: 'PM Fasal Bima Yojana', ta: 'பிரதமர் பசல் பீமா யோஜனா', hi: 'पीएम फसल बीमा योजना' },
        desc: { en: 'Crop insurance scheme to protect farmers against crop loss due to natural calamities.', ta: 'இயற்கை பேரிடர்களால் பயிர் இழப்பிலிருந்து விவசாயிகளை பாதுகாக்கும் பயிர் காப்பீட்டு திட்டம்.', hi: 'प्राकृतिक आपदाओं से फसल नुकसान से किसानों की रक्षा करने वाली फसल बीमा योजना।' },
        overview: { en: 'PMFBY provides comprehensive insurance coverage against crop failure, helping stabilize farmer income.', ta: 'PMFBY பயிர் தோல்விக்கு எதிராக விரிவான காப்பீட்டை வழங்குகிறது.', hi: 'PMFBY फसल विफलता के खिलाफ व्यापक बीमा कवरेज प्रदान करता है।' },
        benefits: { en: ['Low premium rates (2% for Kharif, 1.5% for Rabi)', 'Coverage for all food & oilseed crops', 'Technology-driven claim settlement', 'No cap on government subsidy'], ta: ['குறைந்த பிரீமியம்', 'அனைத்து உணவு & எண்ணெய் விதை பயிர்கள்', 'தொழில்நுட்ப அடிப்படையில் உரிமை தீர்வு', 'அரசு மானியத்தில் வரம்பு இல்லை'], hi: ['कम प्रीमियम दरें', 'सभी खाद्य और तिलहन फसलें', 'प्रौद्योगिकी-संचालित दावा निपटान', 'सरकारी सब्सिडी पर कोई सीमा नहीं'] },
        eligibility: { en: ['All farmers including sharecroppers and tenant farmers', 'Growing notified crops in notified areas', 'Crop loan borrowers compulsorily covered'], ta: ['பங்கு பயிரிடுபவர்கள் உட்பட அனைத்து விவசாயிகள்', 'அறிவிக்கப்பட்ட பகுதிகளில் பயிர் செய்பவர்கள்'], hi: ['बटाईदार और किरायेदार किसान सहित सभी किसान', 'अधिसूचित क्षेत्रों में अधिसूचित फसलें उगाने वाले'] },
        documents: { en: ['Aadhaar Card', 'Land records / lease agreement', 'Bank account details', 'Sowing certificate'], ta: ['ஆதார் அட்டை', 'நில பதிவுகள்', 'வங்கி கணக்கு', 'விதைப்பு சான்றிதழ்'], hi: ['आधार कार्ड', 'भूमि रिकॉर्ड', 'बैंक खाता', 'बुवाई प्रमाण पत्र'] },
        applyUrl: 'https://pmfby.gov.in'
    },
    {
        id: 'kcc', role: 'farmer', eligibilityStatus: 'maybe',
        icon: '💳', ministry: 'Agriculture', category: 'Credit',
        name: { en: 'Kisan Credit Card (KCC)', ta: 'கிசான் கிரெடிட் கார்டு', hi: 'किसान क्रेडिट कार्ड' },
        desc: { en: 'Provides farmers with affordable credit for agricultural needs and allied activities.', ta: 'விவசாய தேவைகளுக்கு மலிவான கடன் வழங்குகிறது.', hi: 'कृषि आवश्यकताओं के लिए किफायती ऋण प्रदान करता है।' },
        overview: { en: 'KCC provides timely and adequate credit to farmers for their crop production and other needs at reasonable interest rates.', ta: 'KCC விவசாயிகளுக்கு சரியான நேரத்தில் போதுமான கடன் வழங்குகிறது.', hi: 'KCC किसानों को उचित ब्याज दरों पर समय पर पर्याप्त ऋण प्रदान करता है।' },
        benefits: { en: ['Credit up to ₹3 lakh at 4% interest', 'Flexible repayment options', 'Insurance coverage included', 'ATM-enabled card'], ta: ['₹3 லட்சம் வரை 4% வட்டியில் கடன்', 'நெகிழ்வான திருப்பிச் செலுத்தல்'], hi: ['₹3 लाख तक 4% ब्याज पर ऋण', 'लचीला पुनर्भुगतान'] },
        eligibility: { en: ['Individual farmers (owner/tenant)', 'Self Help Groups or Joint Liability Groups', 'Must have cultivable land'], ta: ['தனிப்பட்ட விவசாயிகள்', 'சுய உதவிக் குழுக்கள்', 'பயிரிடக்கூடிய நிலம்'], hi: ['व्यक्तिगत किसान', 'स्वयं सहायता समूह', 'कृषि योग्य भूमि'] },
        documents: { en: ['Aadhaar & PAN Card', 'Land documents', 'Passport photos', 'Application form'], ta: ['ஆதார் & PAN அட்டை', 'நில ஆவணங்கள்', 'புகைப்படங்கள்'], hi: ['आधार और PAN कार्ड', 'भूमि दस्तावेज', 'फोटो'] },
        applyUrl: 'https://www.pmkisan.gov.in'
    },
    {
        id: 'soil-health', role: 'farmer', eligibilityStatus: 'eligible',
        icon: '🧪', ministry: 'Agriculture', category: 'Agriculture',
        name: { en: 'Soil Health Card Scheme', ta: 'மண் ஆரோக்கிய அட்டை திட்டம்', hi: 'मृदा स्वास्थ्य कार्ड योजना' },
        desc: { en: 'Provides soil health information and recommendations for balanced use of fertilizers.', ta: 'மண் ஆரோக்கிய தகவல் மற்றும் உர பயன்பாட்டு பரிந்துரைகள்.', hi: 'मिट्टी स्वास्थ्य जानकारी और उर्वरक उपयोग की सिफारिशें।' },
        overview: { en: 'The Soil Health Card provides crop-wise recommendations for nutrients and fertilizers to help farmers improve productivity.', ta: 'மண் ஆரோக்கிய அட்டை பயிர் வாரியாக ஊட்டச்சத்து பரிந்துரைகளை வழங்குகிறது.', hi: 'मृदा स्वास्थ्य कार्ड फसल-वार पोषक तत्व सिफारिशें प्रदान करता है।' },
        benefits: { en: ['Free soil testing', 'Crop-wise fertilizer recommendations', 'Improves crop yield', 'Reduces farming costs'], ta: ['இலவச மண் பரிசோதனை', 'பயிர் வாரியான பரிந்துரைகள்'], hi: ['मुफ्त मिट्टी परीक्षण', 'फसल-वार उर्वरक सिफारिशें'] },
        eligibility: { en: ['All farmers across India', 'No income criteria'], ta: ['இந்தியா முழுவதும் உள்ள அனைத்து விவசாயிகள்'], hi: ['भारत भर के सभी किसान'] },
        documents: { en: ['Aadhaar Card', 'Land details'], ta: ['ஆதார் அட்டை', 'நில விவரங்கள்'], hi: ['आधार कार्ड', 'भूमि विवरण'] },
        applyUrl: 'https://soilhealth.dac.gov.in'
    },
    {
        id: 'enam', role: 'farmer', eligibilityStatus: 'maybe',
        icon: '🏪', ministry: 'Agriculture', category: 'Market Access',
        name: { en: 'e-NAM (National Agriculture Market)', ta: 'e-NAM', hi: 'e-NAM (राष्ट्रीय कृषि बाजार)' },
        desc: { en: 'Online trading platform for agricultural commodities for better price discovery.', ta: 'விவசாய பொருட்களுக்கான ஆன்லைன் வர்த்தக தளம்.', hi: 'कृषि वस्तुओं के लिए ऑनलाइन ट्रेडिंग प्लेटफॉर्म।' },
        overview: { en: 'e-NAM is a pan-India electronic trading portal networking existing APMC mandis to create a unified national market.', ta: 'e-NAM என்பது APMC மண்டிகளை இணைக்கும் ஒருங்கிணைந்த தேசிய சந்தை.', hi: 'e-NAM एक अखिल भारतीय इलेक्ट्रॉनिक ट्रेडिंग पोर्टल है।' },
        benefits: { en: ['Better price discovery', 'Transparent trading', 'Direct market access', 'Online payment'], ta: ['சிறந்த விலை கண்டறிதல்', 'வெளிப்படையான வர்த்தகம்'], hi: ['बेहतर मूल्य खोज', 'पारदर्शी व्यापार'] },
        eligibility: { en: ['Registered farmers', 'Valid APMC license for traders'], ta: ['பதிவு செய்யப்பட்ட விவசாயிகள்'], hi: ['पंजीकृत किसान'] },
        documents: { en: ['Aadhaar Card', 'Bank account', 'Mobile number'], ta: ['ஆதார் அட்டை', 'வங்கி கணக்கு'], hi: ['आधार कार्ड', 'बैंक खाता'] },
        applyUrl: 'https://enam.gov.in'
    },
    {
        id: 'pm-sinchai', role: 'farmer', eligibilityStatus: 'eligible',
        icon: '💧', ministry: 'Agriculture', category: 'Irrigation',
        name: { en: 'PM Krishi Sinchai Yojana', ta: 'பிரதமர் கிருஷி சிஞ்சாய் யோஜனா', hi: 'पीएम कृषि सिंचाई योजना' },
        desc: { en: 'Ensures water access to every farm (Har Khet Ko Paani) with micro-irrigation support.', ta: 'ஒவ்வொரு வயலுக்கும் நீர் அணுகலை உறுதி செய்கிறது.', hi: 'हर खेत को पानी — सूक्ष्म सिंचाई सहायता।' },
        overview: { en: 'PMKSY aims at providing end-to-end solutions in irrigation supply chain with focus on water use efficiency.', ta: 'PMKSY நீர் பயன்பாட்டு திறனில் கவனம் செலுத்தி நீர்ப்பாசன தீர்வுகளை வழங்குகிறது.', hi: 'PMKSY जल उपयोग दक्षता पर ध्यान देकर सिंचाई समाधान प्रदान करता है।' },
        benefits: { en: ['Subsidy up to 55% for micro irrigation', 'Drip and sprinkler systems', 'Water storage support', 'Training programs'], ta: ['நுண் நீர்ப்பாசனத்திற்கு 55% மானியம்', 'சொட்டு நீர் அமைப்புகள்'], hi: ['सूक्ष्म सिंचाई पर 55% सब्सिडी', 'ड्रिप और स्प्रिंकलर सिस्टम'] },
        eligibility: { en: ['All farmer categories', 'Priority to drought-prone areas', 'Must have irrigable land'], ta: ['அனைத்து விவசாய வகைகள்', 'வறட்சி பகுதிகளுக்கு முன்னுரிமை'], hi: ['सभी किसान श्रेणियां', 'सूखा प्रभावित क्षेत्रों को प्राथमिकता'] },
        documents: { en: ['Aadhaar Card', 'Land ownership proof', 'Bank details', 'Farm layout'], ta: ['ஆதார் அட்டை', 'நில உரிமை சான்று'], hi: ['आधार कार्ड', 'भूमि स्वामित्व प्रमाण'] },
        applyUrl: 'https://pmksy.gov.in'
    },
    {
        id: 'national-scholarship', role: 'student', eligibilityStatus: 'eligible',
        icon: '🎓', ministry: 'Education', category: 'Scholarship',
        name: { en: 'National Scholarship Portal', ta: 'தேசிய உதவித்தொகை போர்ட்டல்', hi: 'राष्ट्रीय छात्रवृत्ति पोर्टल' },
        desc: { en: 'One-stop platform for multiple scholarship schemes from central and state governments.', ta: 'மத்திய மற்றும் மாநில அரசு உதவித்தொகைகளுக்கான ஒரே தளம்.', hi: 'केंद्र और राज्य सरकार की छात्रवृत्ति योजनाओं के लिए एक मंच।' },
        overview: { en: 'The National Scholarship Portal is a digital platform offering Central and State Government scholarships to students, simplifying the application process.', ta: 'தேசிய உதவித்தொகை போர்ட்டல் மாணவர்களுக்கு உதவித்தொகைகளை வழங்கும் டிஜிட்டல் தளம்.', hi: 'राष्ट्रीय छात्रवृत्ति पोर्टल छात्रों को छात्रवृत्ति प्रदान करने वाला डिजिटल मंच है।' },
        benefits: { en: ['Multiple scholarships in one place', 'Direct benefit transfer', 'Transparent selection process', 'Pre-matric and post-matric support'], ta: ['ஒரே இடத்தில் பல உதவித்தொகைகள்', 'நேரடி பலன் பரிமாற்றம்'], hi: ['एक ही स्थान पर कई छात्रवृत्तियां', 'प्रत्यक्ष लाभ हस्तांतरण'] },
        eligibility: { en: ['Indian students enrolled in recognized institutions', 'Family income below specified limit', 'Minimum attendance required', 'Valid category certificate (if applicable)'], ta: ['அங்கீகரிக்கப்பட்ட நிறுவனங்களில் பயிலும் மாணவர்கள்', 'குடும்ப வருமான வரம்பு'], hi: ['मान्यता प्राप्त संस्थानों में नामांकित छात्र', 'पारिवारिक आय सीमा'] },
        documents: { en: ['Aadhaar Card', 'Income certificate', 'Caste certificate (if applicable)', 'Previous mark sheets', 'Bank passbook', 'Institution verification'], ta: ['ஆதார் அட்டை', 'வருமான சான்றிதழ்', 'சாதி சான்றிதழ்', 'மதிப்பெண் பட்டியல்'], hi: ['आधार कार्ड', 'आय प्रमाण पत्र', 'जाति प्रमाण पत्र', 'अंक पत्र'] },
        applyUrl: 'https://scholarships.gov.in'
    },
    {
        id: 'pm-vidyalakshmi', role: 'student', eligibilityStatus: 'eligible',
        icon: '🏦', ministry: 'Finance', category: 'Education Loan',
        name: { en: 'PM Vidyalakshmi Education Loan', ta: 'பிரதமர் வித்யாலக்ஷ்மி கல்விக் கடன்', hi: 'पीएम विद्यालक्ष्मी शिक्षा ऋण' },
        desc: { en: 'Single-window portal for education loans from multiple banks with interest subsidy.', ta: 'பல வங்கிகளிலிருந்து கல்விக் கடனுக்கான ஒரே சாளர தளம்.', hi: 'कई बैंकों से शिक्षा ऋण के लिए एकल खिड़की पोर्टल।' },
        overview: { en: 'Vidyalakshmi portal provides students a single window to access education loans from multiple banks and also apply for government scholarships.', ta: 'வித்யாலக்ஷ்மி தளம் மாணவர்களுக்கு கல்விக் கடன் அணுகலை வழங்குகிறது.', hi: 'विद्यालक्ष्मी पोर्टल छात्रों को शिक्षा ऋण उपलब्ध कराता है।' },
        benefits: { en: ['Compare loans from 38+ banks', 'Interest subsidy for economically weaker', 'No collateral up to ₹7.5 lakh', 'Simple online application'], ta: ['38+ வங்கிகளிலிருந்து கடன் ஒப்பீடு', 'வட்டி மானியம்'], hi: ['38+ बैंकों से ऋण की तुलना', 'ब्याज सब्सिडी'] },
        eligibility: { en: ['Indian students admitted to recognized courses', 'Courses in India or abroad', 'Family income below ₹4.5 lakh for subsidy'], ta: ['அங்கீகரிக்கப்பட்ட படிப்புகளில் சேர்க்கப்பட்ட மாணவர்கள்'], hi: ['मान्यता प्राप्त पाठ्यक्रमों में प्रवेशित छात्र'] },
        documents: { en: ['Admission letter', 'Aadhaar Card', 'Income proof', 'Mark sheets', 'Fee structure'], ta: ['சேர்க்கை கடிதம்', 'ஆதார் அட்டை', 'வருமான சான்று'], hi: ['प्रवेश पत्र', 'आधार कार्ड', 'आय प्रमाण'] },
        applyUrl: 'https://www.vidyalakshmi.co.in'
    },
    {
        id: 'skill-india', role: 'student', eligibilityStatus: 'maybe',
        icon: '🛠️', ministry: 'Skill Development', category: 'Skill Training',
        name: { en: 'Skill India Mission (PMKVY)', ta: 'ஸ்கில் இந்தியா மிஷன்', hi: 'स्किल इंडिया मिशन (PMKVY)' },
        desc: { en: 'Free skill development training with certification and placement support.', ta: 'இலவச திறன் மேம்பாட்டு பயிற்சி, சான்றிதழ் மற்றும் வேலைவாய்ப்பு ஆதரவு.', hi: 'मुफ्त कौशल प्रशिक्षण, प्रमाणन और प्लेसमेंट सहायता।' },
        overview: { en: 'PMKVY enables Indian youth to take up industry-relevant skill training that helps them secure a better livelihood.', ta: 'PMKVY இந்திய இளைஞர்களுக்கு தொழில் தொடர்பான திறன் பயிற்சியை வழங்குகிறது.', hi: 'PMKVY भारतीय युवाओं को उद्योग-प्रासंगिक कौशल प्रशिक्षण प्रदान करता है।' },
        benefits: { en: ['Free training in 300+ job roles', 'Government certification', 'Placement assistance', '₹8,000 reward on completion'], ta: ['300+ தொழில் பாத்திரங்களில் இலவச பயிற்சி', 'அரசு சான்றிதழ்'], hi: ['300+ जॉब रोल में मुफ्त प्रशिक्षण', 'सरकारी प्रमाणन'] },
        eligibility: { en: ['Indian nationals aged 15-45', 'No educational qualification required for basic courses', 'Aadhaar card mandatory'], ta: ['15-45 வயது இந்திய குடிமக்கள்', 'அடிப்படை பாடங்களுக்கு கல்வி தகுதி தேவையில்லை'], hi: ['15-45 आयु वर्ग के भारतीय नागरिक', 'बुनियादी पाठ्यक्रमों के लिए शैक्षिक योग्यता आवश्यक नहीं'] },
        documents: { en: ['Aadhaar Card', 'Bank account details', 'Passport photo'], ta: ['ஆதார் அட்டை', 'வங்கி கணக்கு'], hi: ['आधार कार्ड', 'बैंक खाता'] },
        applyUrl: 'https://www.pmkvyofficial.org'
    },
    {
        id: 'inspire', role: 'student', eligibilityStatus: 'eligible',
        icon: '🔬', ministry: 'Science & Technology', category: 'Scholarship',
        name: { en: 'INSPIRE Scholarship (DST)', ta: 'INSPIRE உதவித்தொகை', hi: 'INSPIRE छात्रवृत्ति' },
        desc: { en: 'Scholarship for students pursuing natural and basic sciences at BSc/MSc level.', ta: 'BSc/MSc மாணவர்களுக்கான அறிவியல் உதவித்தொகை.', hi: 'BSc/MSc स्तर पर प्राकृतिक विज्ञान के छात्रों के लिए छात्रवृत्ति।' },
        overview: { en: 'INSPIRE aims to attract talent to the study of science at an early age and strengthen the national science and technology base.', ta: 'INSPIRE அறிவியல் படிப்பில் திறமையை ஈர்ப்பதை நோக்கமாகக் கொண்டுள்ளது.', hi: 'INSPIRE का उद्देश्य कम उम्र में विज्ञान अध्ययन की ओर प्रतिभा को आकर्षित करना है।' },
        benefits: { en: ['₹80,000 scholarship per year', '5-year support for BSc to PhD', 'Summer research attachment', 'Mentorship program'], ta: ['ஆண்டுக்கு ₹80,000 உதவித்தொகை', '5 ஆண்டு ஆதரவு'], hi: ['₹80,000 प्रति वर्ष छात्रवृत्ति', '5 वर्ष का समर्थन'] },
        eligibility: { en: ['Top 1% in Class 12 board exams', 'Pursuing BSc/BS/Int. MSc in natural sciences', 'Age 17-22 years'], ta: ['12ம் வகுப்பு தேர்வில் முதல் 1%', 'இயற்கை அறிவியலில் BSc/MSc'], hi: ['12वीं बोर्ड परीक्षा में शीर्ष 1%', 'प्राकृतिक विज्ञान में BSc/MSc'] },
        documents: { en: ['Class 12 mark sheet', 'Admission proof', 'Aadhaar', 'Bank details'], ta: ['12ம் வகுப்பு மதிப்பெண் பட்டியல்', 'சேர்க்கை சான்று'], hi: ['12वीं अंक पत्र', 'प्रवेश प्रमाण'] },
        applyUrl: 'https://online-inspire.gov.in'
    },
    {
        id: 'digital-india', role: 'student', eligibilityStatus: 'maybe',
        icon: '💻', ministry: 'Electronics & IT', category: 'Digital Literacy',
        name: { en: 'Digital India Internship Scheme', ta: 'டிஜிட்டல் இந்தியா இன்டர்ன்ஷிப்', hi: 'डिजिटल इंडिया इंटर्नशिप योजना' },
        desc: { en: 'Paid internship in government ministries for students in technology and innovation.', ta: 'தொழில்நுட்பத்தில் மாணவர்களுக்கான ஊதிய இன்டர்ன்ஷிப்.', hi: 'प्रौद्योगिकी और नवाचार में छात्रों के लिए सशुल्क इंटर्नशिप।' },
        overview: { en: 'This scheme provides internship opportunities to students in technical and management fields in government departments.', ta: 'இந்த திட்டம் மாணவர்களுக்கு அரசு துறைகளில் இன்டர்ன்ஷிப் வாய்ப்புகளை வழங்குகிறது.', hi: 'यह योजना छात्रों को सरकारी विभागों में इंटर्नशिप अवसर प्रदान करती है।' },
        benefits: { en: ['Monthly stipend of ₹10,000', 'Certificate from government', 'Real-world project experience', 'Networking opportunities'], ta: ['மாதாந்திர உதவித்தொகை ₹10,000', 'அரசு சான்றிதழ்'], hi: ['₹10,000 मासिक वजीफा', 'सरकारी प्रमाण पत्र'] },
        eligibility: { en: ['Students in BTech/MTech/MBA/MCA', 'Minimum 60% aggregate', 'Indian citizen'], ta: ['BTech/MTech/MBA/MCA மாணவர்கள்', '60% மதிப்பெண்'], hi: ['BTech/MTech/MBA/MCA छात्र', 'न्यूनतम 60% अंक'] },
        documents: { en: ['College ID', 'Resume', 'Aadhaar', 'Mark sheets'], ta: ['கல்லூரி அடையாள அட்டை', 'தொழில் விவரக்குறிப்பு'], hi: ['कॉलेज आईडी', 'बायोडाटा'] },
        applyUrl: 'https://digitalindia.gov.in'
    },
    {
        id: 'ugc-net', role: 'student', eligibilityStatus: 'not',
        icon: '📚', ministry: 'Education', category: 'Fellowship',
        name: { en: 'UGC NET JRF Fellowship', ta: 'UGC NET JRF ஃபெல்லோஷிப்', hi: 'UGC NET JRF फेलोशिप' },
        desc: { en: 'Junior Research Fellowship for students pursuing PhD in universities.', ta: 'PhD மாணவர்களுக்கான ஆராய்ச்சி ஃபெல்லோஷிப்.', hi: 'पीएचडी छात्रों के लिए जूनियर रिसर्च फेलोशिप।' },
        overview: { en: 'UGC NET JRF provides financial assistance to research students for pursuing research in various disciplines.', ta: 'UGC NET JRF பல்வேறு துறைகளில் ஆராய்ச்சி மாணவர்களுக்கு நிதி உதவி வழங்குகிறது.', hi: 'UGC NET JRF विभिन्न विषयों में शोध छात्रों को वित्तीय सहायता प्रदान करता है।' },
        benefits: { en: ['₹31,000/month for first 2 years', '₹35,000/month for remaining tenure', 'Contingency grant', 'HRA as per norms'], ta: ['முதல் 2 ஆண்டுகளுக்கு ₹31,000/மாதம்', 'எஞ்சிய காலத்திற்கு ₹35,000/மாதம்'], hi: ['पहले 2 वर्ष ₹31,000/माह', 'शेष अवधि ₹35,000/माह'] },
        eligibility: { en: ['Must qualify UGC NET exam with JRF', 'Masters degree with 55% marks', 'Age below 30 years'], ta: ['UGC NET தேர்வில் JRF தகுதி', 'முதுகலை 55% மதிப்பெண்'], hi: ['UGC NET परीक्षा में JRF योग्यता', 'स्नातकोत्तर 55% अंक'] },
        documents: { en: ['NET score card', 'Masters degree certificate', 'Research proposal', 'Aadhaar'], ta: ['NET மதிப்பெண் அட்டை', 'முதுகலை சான்றிதழ்'], hi: ['NET स्कोर कार्ड', 'स्नातकोत्तर प्रमाण पत्र'] },
        applyUrl: 'https://ugcnet.nta.nic.in'
    }
];

// Category data
const categoryData = {
    categories: [
        { icon: '🎓', name: { en: 'Education & Scholarships', ta: 'கல்வி & உதவித்தொகை', hi: 'शिक्षा और छात्रवृत्ति' }, count: 120 },
        { icon: '🌾', name: { en: 'Agriculture & Farming', ta: 'விவசாயம் & பண்ணை', hi: 'कृषि और खेती' }, count: 95 },
        { icon: '🏥', name: { en: 'Health & Wellness', ta: 'சுகாதாரம் & நலன்', hi: 'स्वास्थ्य और कल्याण' }, count: 78 },
        { icon: '🏠', name: { en: 'Housing & Urban', ta: 'வீட்டுவசதி & நகர்ப்புற', hi: 'आवास और शहरी' }, count: 45 },
        { icon: '💼', name: { en: 'Employment & Skills', ta: 'வேலைவாய்ப்பு & திறன்கள்', hi: 'रोजगार और कौशल' }, count: 67 },
        { icon: '👩', name: { en: 'Women & Child', ta: 'பெண்கள் & குழந்தை', hi: 'महिला और बाल' }, count: 52 },
        { icon: '🏦', name: { en: 'Financial Inclusion', ta: 'நிதி உள்ளடக்கம்', hi: 'वित्तीय समावेशन' }, count: 38 },
        { icon: '🔌', name: { en: 'Infrastructure & Energy', ta: 'உள்கட்டமைப்பு & எரிசக்தி', hi: 'बुनियादी ढांचा और ऊर्जा' }, count: 42 }
    ],
    states: [
        { icon: '🏛️', name: { en: 'Tamil Nadu', ta: 'தமிழ்நாடு', hi: 'तमिलनाडु' }, count: 85 },
        { icon: '🏛️', name: { en: 'Uttar Pradesh', ta: 'உத்தரப் பிரதேசம்', hi: 'उत्तर प्रदेश' }, count: 92 },
        { icon: '🏛️', name: { en: 'Maharashtra', ta: 'மகாராஷ்டிரா', hi: 'महाराष्ट्र' }, count: 78 },
        { icon: '🏛️', name: { en: 'Karnataka', ta: 'கர்நாடகா', hi: 'कर्नाटक' }, count: 65 },
        { icon: '🏛️', name: { en: 'Rajasthan', ta: 'ராஜஸ்தான்', hi: 'राजस्थान' }, count: 58 },
        { icon: '🏛️', name: { en: 'Gujarat', ta: 'குஜராத்', hi: 'गुजरात' }, count: 54 },
        { icon: '🏛️', name: { en: 'West Bengal', ta: 'மேற்கு வங்காளம்', hi: 'पश्चिम बंगाल' }, count: 48 },
        { icon: '🏛️', name: { en: 'Kerala', ta: 'கேரளா', hi: 'केरल' }, count: 62 }
    ],
    ministries: [
        { icon: '🌾', name: { en: 'Ministry of Agriculture', ta: 'வேளாண்மை அமைச்சகம்', hi: 'कृषि मंत्रालय' }, count: 45 },
        { icon: '📖', name: { en: 'Ministry of Education', ta: 'கல்வி அமைச்சகம்', hi: 'शिक्षा मंत्रालय' }, count: 58 },
        { icon: '🏥', name: { en: 'Ministry of Health', ta: 'சுகாதார அமைச்சகம்', hi: 'स्वास्थ्य मंत्रालय' }, count: 35 },
        { icon: '💻', name: { en: 'Ministry of Electronics & IT', ta: 'மின்னணு & IT அமைச்சகம்', hi: 'इलेक्ट्रॉनिक्स और IT मंत्रालय' }, count: 22 },
        { icon: '🏗️', name: { en: 'Ministry of Rural Development', ta: 'கிராம வளர்ச்சி அமைச்சகம்', hi: 'ग्रामीण विकास मंत्रालय' }, count: 40 },
        { icon: '👩', name: { en: 'Ministry of Women & Child', ta: 'பெண்கள் & குழந்தை நல அமைச்சகம்', hi: 'महिला और बाल विकास मंत्रालय' }, count: 28 },
        { icon: '💼', name: { en: 'Ministry of Labour', ta: 'தொழிலாளர் அமைச்சகம்', hi: 'श्रम मंत्रालय' }, count: 32 },
        { icon: '🏦', name: { en: 'Ministry of Finance', ta: 'நிதி அமைச்சகம்', hi: 'वित्त मंत्रालय' }, count: 18 }
    ]
};

let currentCategoryTab = 'categories';
let currentSchemeId = null;

function renderCategoryGrid(tab) {
    if (tab) currentCategoryTab = tab;
    const grid = document.getElementById('category-grid');
    if (!grid) return;
    const items = categoryData[currentCategoryTab] || [];
    grid.innerHTML = items.map(item => `
    <div class="category-card" onclick="handleCategoryClick('${item.name.en}')">
      <div class="category-card__icon">${item.icon}</div>
      <div class="category-card__info">
        <div class="category-card__name">${item.name[currentLang] || item.name.en}</div>
        <div class="category-card__count">${item.count} ${currentLang === 'ta' ? 'திட்டங்கள்' : currentLang === 'hi' ? 'योजनाएं' : 'schemes'}</div>
      </div>
    </div>
  `).join('');
}

function renderDashboardSchemes(filter = '') {
    const grid = document.getElementById('dashboard-schemes');
    if (!grid) return;
    const role = window.appState?.role || 'student';
    let schemes = schemesData.filter(s => s.role === role);
    if (filter) {
        const q = filter.toLowerCase();
        schemes = schemes.filter(s => (s.name[currentLang] || s.name.en).toLowerCase().includes(q) || (s.desc[currentLang] || s.desc.en).toLowerCase().includes(q));
    }
    grid.innerHTML = schemes.map(s => renderSchemeCard(s)).join('');
}

function renderSchemeCard(s) {
    const statusMap = { eligible: { class: 'badge-eligible', label: t('eligible') }, maybe: { class: 'badge-maybe', label: t('possiblyEligible') }, not: { class: 'badge-not', label: t('notEligible') } };
    const status = statusMap[s.eligibilityStatus] || statusMap.maybe;
    const benefits = (s.benefits[currentLang] || s.benefits.en).slice(0, 2);
    return `
    <div class="scheme-card">
      <div class="scheme-card__header">
        <div>
          <div class="scheme-card__title">${s.name[currentLang] || s.name.en}</div>
          <div class="scheme-card__desc mt-2">${s.desc[currentLang] || s.desc.en}</div>
        </div>
        <div class="scheme-card__icon scheme-card__icon--${s.role}">${s.icon}</div>
      </div>
      <div class="scheme-card__benefits">
        ${benefits.map(b => `<span class="scheme-card__benefit-tag">${b}</span>`).join('')}
      </div>
      <div class="scheme-card__footer">
        <span class="badge ${status.class}">${status.label}</span>
        <button class="btn btn-sm btn-outline" onclick="showSchemeDetails('${s.id}')">${t('knowMore')}</button>
      </div>
    </div>
  `;
}

function renderSchemeDetails(id) {
    currentSchemeId = id;
    const s = schemesData.find(x => x.id === id);
    if (!s) return;
    document.getElementById('detail-title').textContent = s.name[currentLang] || s.name.en;
    const meta = document.getElementById('detail-meta');
    meta.innerHTML = `
    <span class="scheme-details__tag">🏛️ ${s.ministry}</span>
    <span class="scheme-details__tag">📂 ${s.category}</span>
    <span class="scheme-details__tag">👤 ${s.role === 'student' ? t('roleStudent') : t('roleFarmer')}</span>
  `;
    document.getElementById('detail-overview').textContent = s.overview[currentLang] || s.overview.en;
    const renderList = (items, iconChar) => items.map(i => `<div class="details-section__list-item"><span class="details-section__list-icon">${iconChar}</span>${i}</div>`).join('');
    document.getElementById('detail-benefits').innerHTML = renderList(s.benefits[currentLang] || s.benefits.en, '✅');
    document.getElementById('detail-eligibility').innerHTML = renderList(s.eligibility[currentLang] || s.eligibility.en, '📌');
    document.getElementById('detail-documents').innerHTML = renderList(s.documents[currentLang] || s.documents.en, '📄');

    const box = document.getElementById('detail-eligibility-box');
    box.className = 'eligibility-box';
    if (s.eligibilityStatus === 'eligible') {
        box.classList.add('eligibility-box--eligible');
        document.getElementById('eligibility-icon').textContent = '✅';
        document.getElementById('eligibility-title').textContent = t('eligible');
        document.getElementById('eligibility-desc').textContent = t('eligibleDesc');
    } else if (s.eligibilityStatus === 'maybe') {
        box.classList.add('eligibility-box--maybe');
        document.getElementById('eligibility-icon').textContent = '⚠️';
        document.getElementById('eligibility-title').textContent = t('possiblyEligible');
        document.getElementById('eligibility-desc').textContent = t('possiblyEligibleDesc');
    } else {
        box.classList.add('eligibility-box--not');
        document.getElementById('eligibility-icon').textContent = '❌';
        document.getElementById('eligibility-title').textContent = t('notEligible');
        document.getElementById('eligibility-desc').textContent = t('notEligibleDesc');
    }
    document.getElementById('detail-apply-btn').href = s.applyUrl;
}

function handleCategoryClick(name) {
    showToast(`Browsing: ${name}`);
}

function filterDashboardSchemes() {
    const q = document.getElementById('dashboard-search')?.value || '';
    renderDashboardSchemes(q);
}
