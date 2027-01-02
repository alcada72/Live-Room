import type { i18nType } from "../types/i18n";

const fr: i18nType = {
  // General
  welcome: "Bienvenue",
  hello: "Bonjour",
  home: "Accueil",
  dashboard: "Tableau de bord",
  settings: "Paramètres",
  profile: "Profil",
  account: "Compte",
  search: "Rechercher",
  notifications: "Notifications",
  menu: "Menu",
  newSold: "Nouvelle vente",
  quickAccess: "Accès rapide",
  CompanyNotFound: "Entreprise introuvable",
  invoiceNumber: "Numéro de facture",
  TryAgain: "Réessayer",
  invoice: "Facture",
  sale: "Vente",
  statusSale: "Statut de la vente",
  newSale: "Nouvelle vente",
  newProduct: "Nouveau produit",
  products: "Produits",
  product: "Produit",
  customers: "Clients",
  category: "Catégorie",
  reports: "Rapports",
  summary: "Résumé",
  todaysSales: "Ventes du jour",
  recentSales: "Ventes récentes",
  contentBlocked: "Contenu bloqué",
  pleaseClickForTermination: "Veuillez cliquer pour terminer.",
  blockedFeature: "Cette fonctionnalité est bloquée.",
  blockedFeatureDescription:
    "Cette fonctionnalité est actuellement bloquée. Veuillez contacter le support pour plus d'informations.",
  blockedFeatureDescriptionAboutNoConfigProfile:
    "Complétez la configuration de votre profil pour débloquer cette fonctionnalité.",
  blockedFeatureDescriptionAboutNoConfigEnterprise:
    "Complétez la configuration de votre entreprise pour débloquer cette fonctionnalité.",
  blockedFeatureDescriptionAboutNoConfigEnterpriseAndProfile:
    "Complétez la configuration de votre profil et de votre entreprise pour débloquer cette fonctionnalité.",
  viewAll: "Voir tout",
  noSalesYet: "Aucune vente pour le moment",
  recentSalesDescription: "Vos ventes récentes apparaîtront ici.",
  Completing: "Finalisation en cours",
  CompleteSale: "Finaliser la vente",
  Saletotal: "Total de la vente",
  cadProdut: "Enregistrer un nouveau produit",
  SaleCompleted: "Vente terminée",
  SaleCompletedDescription: "Vente effectuée avec succès",
  InvoiceNotFound: "Facture introuvable",
  SaleTotal: "Total de la vente",
  InvoiceInformation: "Informations sur la facture",
  InvoiceNumber: "Numéro de facture",
  Sale: "Vente",
  ID: "ID",
  Products: "Produits",
  Summary: "Résumé",
  Subtotal: "Sous-total",
  Discount: "Remise",
  Tax: "TVA / Taxes",
  Total: "Total",

  // Printer
  SelectPrinter: "Sélectionner une imprimante",
  LookingPrinters: "Recherche d'imprimantes...",
  NoPrinterFound: "Aucune imprimante trouvée",
  SearchAgain: "Rechercher à nouveau",
  Printing: "Impression en cours...",
  Print: "Imprimer",
  Couldnotfindtheprinters: "Impossible de trouver les imprimantes.",

  // Active Code
  activeCodeTitle: "Activer le code",
  activeCodeCreateSubtitle: "Créer votre code d'accès",
  activeCodeConfirmSubtitle: "Confirmer votre code d'accès",
  activeCodeCreateTitle: "Créer votre code",
  activeCodeConfirmTitle: "Confirmer votre code",
  activeCodeCreateDescription: "Choisissez un code à {length} chiffres",
  activeCodeConfirmDescription: "Saisissez à nouveau le code pour le confirmer",
  activeCodeEnterDigits: "Saisissez le code à {length} chiffres.",
  activeCodeConfirmDigits: "Confirmez le code à {length} chiffres.",
  activeCodeMismatch: "Les codes ne correspondent pas.",
  activeCodeChange: "Modifier le code",
  disableCodeTitle: "Désactiver le code de verrouillage",
  activeCodeDisableSubtitle:
    "Saisissez votre code actuel pour désactiver le verrouillage",
  activeCodeDisableDescription:
    "Saisissez votre code à {length} chiffres pour désactiver le verrouillage",

  // Backup
  backupSalesTitle: "Sauvegarde des données de vente",
  backupSalesDescription:
    "Sauvegardez vos ventes pour éviter toute perte de données.",

  backupNow: "Sauvegarder maintenant",
  lastBackup: "Dernière sauvegarde : ",

  backupSettings: "Paramètres",
  automaticBackup: "Sauvegarde automatique",
  automaticBackupDescription: "Sauvegardez vos données quotidiennement",
  backupInProgress: "Sauvegarde en cours...",
  backupCompleted: "Sauvegarde effectuée avec succès.",
  backupFailed: "Échec de la sauvegarde. Veuillez réessayer.",
  frequency: "Fréquence",
  daily: "Quotidienne",
  restoreBackup: "Restaurer la sauvegarde",
  restoreBackupDescription:
    "La restauration d'une sauvegarde remplacera vos données actuelles. Veuillez procéder avec prudence.",
  loadBackup: "Charger la sauvegarde",
  backupFileNotFound: "Fichier de sauvegarde introuvable",
  backupNotFound: "Aucune sauvegarde n'a été trouvée pour cet utilisateur.",
  backupData: "Données de sauvegarde",
  backupFound: "Sauvegarde trouvée",
  restoringBackup: "Restauration de la sauvegarde en cours...",
  ignoreBackupConfirmation:
    "Voulez-vous vraiment ignorer la sauvegarde ? Cette action est irréversible.",
  includeVideos: "Inclure les vidéos",
  includeVideosDescription:
    "Les vidéos peuvent augmenter la taille de votre sauvegarde",

  storage: "Stockage",
  backupSize: "Taille de la sauvegarde",

  backupSecurity:
    "Vos sauvegardes peuvent être protégées par un chiffrement de bout en bout. Vous seul pourrez accéder au contenu de vos sauvegardes.",

  // Actions
  save: "Enregistrer",
  cancel: "Annuler",
  confirm: "Confirmer",
  delete: "Supprimer",
  edit: "Modifier",
  editProfile: "Modifier le profil",
  create: "Créer",
  update: "Mettre à jour",
  add: "Ajouter",
  remove: "Retirer",
  close: "Fermer",
  back: "Retour",
  next: "Suivant",
  share: "Partager",
  continue: "Continuer",
  submit: "Soumettre",
  send: "Envoyer",
  loading: "Chargement...",

  // Authentication
  login: "Se connecter",
  loginDescription: "Saisissez vos identifiants pour accéder à votre compte",
  email: "Adresse e-mail",
  password: "Mot de passe",
  rememberMe: "Se souvenir de moi",
  forgotPassword: "Mot de passe oublié ?",
  forgotPasswordDescription:
    "Saisissez votre adresse e-mail pour réinitialiser votre mot de passe",
  resetPassword: "Réinitialiser le mot de passe",
  register: "Créer un compte",
  registerDescription: "Créez un compte pour commencer",
  enterPin: "Saisissez votre code PIN Kamba",
  pinIncorrect: "Code PIN incorrect.",
  showPassword: "Afficher le mot de passe",
  hidePassword: "Masquer le mot de passe",
  loginSuccess: "Connexion réussie",
  loginError: "Adresse e-mail ou mot de passe incorrect",
  secureInformation: "Vos informations sont protégées et sécurisées.",

  // User
  name: "Nom",
  firstName: "Prénom",
  lastName: "Nom de famille",
  username: "Nom d'utilisateur",
  phone: "Téléphone",
  address: "Adresse",

  // Enterprise
  enterprise: "Entreprise",
  companyName: "Nom de l'entreprise",
  TaxIdentificationNumber: "Numéro d'identification fiscale",

  // Messages
  success: "Succès",
  error: "Erreur",
  warning: "Avertissement",
  information: "Information",
  fillAllInput: "Veuillez remplir tous les champs.",
  noResults: "Aucun résultat trouvé.",
  somethingWentWrong: "Une erreur s'est produite.",
  savedSuccessfully: "Enregistré avec succès.",
  deletedSuccessfully: "Supprimé avec succès.",

  // Status
  active: "Actif",
  inactive: "Inactif",
  pending: "En attente",
  completed: "Terminé",
  cancelled: "Annulé",
  ignored: "Ignoré",
  ignore: "Ignorer",

  // Time
  today: "Aujourd'hui",
  yesterday: "Hier",
  tomorrow: "Demain",
  date: "Date",
  time: "Heure",

  // Camera
  AllowCamera: "Autoriser l'accès à la caméra",
  CameraAccess: "Accès à la caméra",
  camera: "Caméra",

  // Settings
  language: "Langue",
  theme: "Thème",
  changelanguage: "Changer de langue",
  LastUpdate: "Dernière mise à jour",
  lightMode: "Mode clair",
  darkMode: "Mode sombre",
  notificationsEnabled: "Notifications activées",
  general: "Général",
  backup: "Sauvegarde",
  accountSection: "Compte",
  informationSection: "Informations",
  about: "À propos",
  terms: "Conditions générales",
  privacy: "Politique de confidentialité",
  security: "Sécurité",
  customizeExperience: "Personnalisez votre expérience.",
  version: "Version",
};

export default fr;
