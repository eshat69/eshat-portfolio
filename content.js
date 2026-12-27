/* ============================================================
   EDIT YOUR SITE HERE. You do not need to touch index.html.

   photo      : save your picture as images/photo.jpg (shows automatically)
   projects   : each project is one block below. To add a project, copy a block.
     id        name used for the screenshot file: images/<id>.png (or .jpg, .webp)
               When that file exists, it appears on the card and inside the popup.
     art       card illustration: rice, fraudring, credit, nagorik, fl, quant,
               realestate, solar, tweet, or any short text such as GIS or SQL
     status    optional badge, for example "In development"
     workflow  the steps, in order, shown in the popup
     uses      how the project is used, shown in the popup
     links     [["GitHub","https://..."],["Live demo","https://..."]]
   ============================================================ */
(function(){
var GH='https://github.com/eshat69/';
window.SITE={
photo:'images/photo.jpg',
skills:['Python','C','Java','JavaScript','Assembly','Pandas','NumPy','EDA','Data Cleaning','Forecasting','Regression','Classification','Computer Vision','Feature Extraction','NLP','Embeddings','TF-IDF','Scikit-learn','PyTorch','Keras','TensorFlow','OpenCV','SHAP','LIME','Grad-CAM','LIT','Flask','FastAPI','Django','Streamlit','Git and GitHub','Jupyter','Google Colab','Power BI'],
projects:[
{id:'rice',title:'Rice Leaf Disease Detection',art:'rice',status:'Research project',
 short:'EfficientNet-B0 features with an SVM classifier, plus Grad-CAM heatmaps. 98.10% classification accuracy.',
 stack:['Python','EfficientNet-B0','SVM','Grad-CAM','OpenCV'],
 workflow:['Collect rice leaf images and preprocess them with OpenCV','Extract deep features with EfficientNet-B0','Classify the disease with an SVM','Explain each prediction with a Grad-CAM heatmap','Evaluate the models and reach 98.10% accuracy'],
 uses:['Classifies a rice leaf image into a disease category','Shows which part of the leaf the model looked at','Supports research on crop disease detection'],links:[]},
{id:'fraudring',title:'FraudRing GNN',art:'fraudring',
 short:'Detects illicit crypto wallets. GraphSAGE reached 0.974 ROC-AUC on a 39,804-wallet test set.',
 stack:['GraphSAGE','GCN','XGBoost'],
 workflow:['Build graph features for each wallet from transaction data','Train baseline models (Logistic Regression and XGBoost)','Train graph neural networks (GCN and GraphSAGE)','Compare models on 39,804 test wallets: GraphSAGE reached ROC-AUC 0.974 and PR-AUC 0.794','Serve the result in a live demo'],
 uses:['Scores a wallet as illicit or licit','Compares classic and graph-based models','Open the live demo to try it'],links:[['GitHub',GH+'fraudring-gnn'],['Live demo','https://fraudring-gnn.onrender.com/']]},
{id:'nagorik',title:'Nagorik Samadhan AI',art:'nagorik',status:'In development, almost done',
 short:'Bangla NLP system for citizen complaints, built with Django and the BanglaPSG dataset.',
 stack:['Bangla NLP','Scikit-learn','Django','PostgreSQL'],
 workflow:['A citizen submits a complaint in Bangla','NLP classifies the complaint category','The system predicts how severe the complaint is','Similar and duplicate complaints are detected','The complaint is recommended to the right department'],
 uses:['Citizens report local issues in their own language','Officials see category, severity and duplicates at a glance','Helps route complaints faster'],links:[['GitHub',GH+'nagorik-samadhan-ai']]},
{id:'brain-thesis',title:'Brain Tumor MRI Detection',art:'MRI',status:'Thesis, in development',
 short:'Thesis research comparing YOLO11 variants for detecting and localizing brain tumors in MRI scans.',
 stack:['YOLO11','Computer Vision','MRI'],
 workflow:['Prepare an MRI dataset with train, validation and test splits','Train several YOLO11 variants','Compare detection and localization metrics across the variants','Select the best model and report the results'],
 uses:['Research on automated tumor detection in MRI scans','Not a clinical tool'],links:[]},
{id:'credit',title:'Credit Score Predictor',art:'credit',
 short:'Multiclass model that predicts credit score categories from financial data, with a Streamlit app.',
 stack:['Scikit-learn','Multiclass','Streamlit'],
 workflow:['Clean the financial and banking data','Engineer features','Train and tune multiclass models','Review feature importance','Deploy the model in a Streamlit app'],
 uses:['Enter a customer\u2019s financial details in the web app','Get a predicted credit score category','See which features mattered most'],links:[['GitHub',GH+'Credit-Score-Predictor'],['Live demo','https://credit-score-predictor-eshat.streamlit.app/']]},
{id:'fl',title:'Privacy-Preserving Health FL',art:'fl',
 short:'Federated learning across simulated hospitals, with differential privacy and SHAP explanations.',
 stack:['Flower','PyTorch','Opacus','SHAP'],
 workflow:['Split the UCI Heart Disease data across simulated hospitals','Train a PyTorch model locally at each hospital','Aggregate the updates with Flower without sharing patient records','Add differential privacy with Opacus','Explain predictions with SHAP'],
 uses:['Research on training together without sharing raw data','Compare privacy protection against model accuracy'],links:[['GitHub',GH+'PrivacyPreservingHealthFL']]},
{id:'quant',title:'Quantitative Trading System',art:'quant',status:'Research project',
 short:'Leakage-aware research framework for daily equity signals. Not a live trading system.',
 stack:['XGBoost','TA-Lib','Backtesting'],
 workflow:['Load daily price data','Build technical features with TA-Lib','Train an XGBoost model','Validate with purged walk-forward splits','Backtest with trading costs included'],
 uses:['Test whether a trading signal survives realistic validation','For research and learning only'],links:[['GitHub',GH+'Quantitative-Trading-System']]},
{id:'realestate',title:'Real Estate Recommendation System',art:'realestate',
 short:'Recommender over a 196K+ property dataset, served through FastAPI.',
 stack:['Python','TF-IDF','PCA','FastAPI'],
 workflow:['Take property records: location, price, size, bedrooms, amenities and descriptions','Encode and scale the structured features','Turn descriptions into TF-IDF vectors and compress them with PCA','Rank similar properties','Serve recommendations through a FastAPI endpoint'],
 uses:['Find properties similar to a listing or a set of preferences','Query recommendations through an API'],links:[['GitHub',GH+'Real-Estate-Recommendation']]},
{id:'solar',title:'Solar Energy Forecasting',art:'solar',
 short:'Predicts solar energy generation from weather data. XGBoost performed best.',
 stack:['XGBoost','Scikit-learn','Streamlit'],
 workflow:['Collect and clean weather data','Train Linear Regression, Random Forest and XGBoost','Compare the three models','Keep XGBoost as the best performer','Serve it in a Streamlit app'],
 uses:['Enter weather conditions in the web app','Get a prediction of solar energy generation'],links:[['GitHub',GH+'Solar-Energy-forecasting'],['Live demo','https://solar-energy-forecasting-eshat.streamlit.app/']]},
{id:'tweet',title:'Tweet Sentiment Classifier',art:'tweet',
 short:'Multiclass tweet sentiment model with CountVectorizer and Linear SVM. 82.55% test accuracy.',
 stack:['NLP','Scikit-learn','Streamlit'],
 workflow:['Clean the tweet text','Convert it to features with CountVectorizer','Train a Linear SVM for multiclass sentiment','Evaluate on a test set: 82.55% accuracy','Deploy in a Streamlit app'],
 uses:['Type or paste a tweet in the web app','Get its predicted sentiment instantly'],links:[['GitHub',GH+'tweet-mining-sentiment-analysis']]},
{id:'urban',title:'Urban Green and Shade Mapping',art:'GIS',
 short:'Field data and GIS analysis of greenery, tree cover and pedestrian shade across Dhaka locations.',
 stack:['Python','GIS','OpenStreetMap'],
 workflow:['Collect field observations at selected Dhaka locations','Clean the location-based data','Map it with GIS and OpenStreetMap','Analyze greenery, tree cover and pedestrian shade'],
 uses:['Compare shade and greenery between locations','Support urban planning and environmental studies'],links:[['GitHub',GH+'urban-green-shade-mapping']]},
{id:'crimedb',title:'Crime Records Hybrid Database',art:'SQL',
 short:'Hybrid MySQL and MongoDB system for crime records.',
 stack:['MySQL','MongoDB'],
 workflow:['Design the relational and document schemas','Load the crime records','Query across both databases','Tune queries for fast retrieval'],
 uses:['Look up and analyze records across complex datasets'],links:[['GitHub',GH+'crime-records-hybrid-db']]},
{id:'java',title:'Java Music Player',art:'JAVA',
 short:'Desktop music player built with Java Swing, with playlists, volume control and a seek bar.',
 stack:['Java','Swing'],
 workflow:['Load audio tracks into a playlist','Play, stop and switch tracks','Adjust volume and seek through a track','Render everything in a Swing interface'],
 uses:['Play and manage local music from a desktop app'],links:[['GitHub',GH+'EchoWave-Java']]},
{id:'x86',title:'x86 Assembly Calculator',art:'x86',
 short:'MASM/TASM calculator with radix conversions and error handling.',
 stack:['Assembly','Emu8086'],
 workflow:['Read the numbers and the operation','Run the calculation using registers','Convert results between number bases','Handle invalid input with error messages'],
 uses:['Do arithmetic and base conversion in Emu8086'],links:[['GitHub',GH+'x86-calculator-v1.0']]},
{id:'safebank',title:'SafeBank-C',art:'C',
 short:'Console bank management system in C with binary file storage.',
 stack:['C','File I/O'],
 workflow:['Open a menu-driven console interface','Create accounts and record transactions','Save everything to a binary file','Reload the saved data on the next run'],
 uses:['Manage bank accounts and transactions from the console'],links:[['GitHub',GH+'SafeBank-C']]}
]};
})();
