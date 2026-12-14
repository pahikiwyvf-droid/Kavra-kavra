import { useEffect, useState, type FormEvent } from 'react';
import { ArrowLeft, Eye, EyeOff, KeyRound, Lock, ShieldCheck } from 'lucide-react';
import { KavraLogo } from './KavraLogo.tsx';
import type { LanguageCode, PlanName, SafeUser } from '../types/kavra.ts';

interface AuthPortalProps {
  initialMode?: 'hotel' | 'super_admin' | 'register';
  lang?: LanguageCode;
  onChangeLang?: (lang: LanguageCode) => void;
  onBack: () => void;
  onAuthenticated: (token: string, user: SafeUser) => void;
}

interface BootstrapStatus {
  demoAdminClaimed: boolean;
  superAdminClaimed: boolean;
  demoEmail: string;
  superAdminEmail: string;
}

const AUTH_COPY: Record<
  LanguageCode,
  {
    back: string;
    hotelTab: string;
    createTab: string;
    superTab: string;
    hotelTitle: string;
    hotelSub: string;
    demoClaimTitle: string;
    demoClaimDesc: string;
    claimPlaceholder: string;
    claimBtn: string;
    alreadyRegistered: string;
    backToDemoSetup: string;
    emailLabel: string;
    passwordLabel: string;
    forgotLink: string;
    signInBtn: string;
    noAccountPrompt: string;
    noAccountCta: string;
    forgotTitle: string;
    forgotSub: string;
    requestResetBtn: string;
    recoveryCodeLabel: string;
    recoveryCodePlaceholder: string;
    newPasswordLabel: string;
    confirmResetBtn: string;
    backToSignIn: string;
    createTitle: string;
    createSub: string;
    hotelNameLabel: string;
    hotelNamePlaceholder: string;
    locationLabel: string;
    locationPlaceholder: string;
    ownerLabel: string;
    ownerPlaceholder: string;
    planLabel: string;
    adminEmailLabel: string;
    createPassLabel: string;
    createBtn: string;
    superBadge: string;
    superTitle: string;
    superSub: string;
    superClaimTitle: string;
    superClaimDescPrefix: string;
    superClaimDescSuffix: string;
    superClaimPlaceholder: string;
    superClaimBtn: string;
    superEmailLabel: string;
    superSignInBtn: string;
    footerNote: string;
  }
> = {
  en: {
    back: 'Back to KAVRA',
    hotelTab: 'Hotel Login',
    createTab: 'Create Hotel',
    superTab: 'Super Admin',
    hotelTitle: 'Hotel Admin Portal',
    hotelSub: 'Sign in to manage your property guide, Wi-Fi credentials, rooms, and guest requests.',
    demoClaimTitle: 'Activate Royal Palace Hotel Demo',
    demoClaimDesc: 'Set a password for the demo administrator account below to enter the dashboard right away:',
    claimPlaceholder: 'Choose password (6+ characters)',
    claimBtn: 'Activate Demo & Enter Dashboard',
    alreadyRegistered: 'Or sign in with an existing hotel account',
    backToDemoSetup: 'Back to Royal Palace demo activation',
    emailLabel: 'Hotel Email',
    passwordLabel: 'Password',
    forgotLink: 'Forgot password?',
    signInBtn: 'Sign In to Dashboard',
    noAccountPrompt: 'New to KAVRA?',
    noAccountCta: 'Create your hotel workspace',
    forgotTitle: 'Reset Password',
    forgotSub: 'Enter your administrator email or apply a 6-digit recovery code issued by KAVRA Super Admin.',
    requestResetBtn: 'Show Recovery Instructions',
    recoveryCodeLabel: '6-Digit Recovery Code',
    recoveryCodePlaceholder: 'e.g. 482910',
    newPasswordLabel: 'New Password (6+ chars)',
    confirmResetBtn: 'Reset Password & Sign In',
    backToSignIn: 'Back to sign in',
    createTitle: 'Create Hotel Workspace',
    createSub: 'Launch a dedicated public QR guide and private management dashboard in seconds.',
    hotelNameLabel: 'Hotel Name *',
    hotelNamePlaceholder: 'e.g. Dar Zellige',
    locationLabel: 'City & Country *',
    locationPlaceholder: 'Marrakech, Morocco',
    ownerLabel: 'Owner / Manager *',
    ownerPlaceholder: 'Full name',
    planLabel: 'Demo Plan',
    adminEmailLabel: 'Admin Email *',
    createPassLabel: 'Password (6+ chars) *',
    createBtn: 'Create Hotel Account',
    superBadge: 'Restricted Platform Console',
    superTitle: 'KAVRA Super Admin',
    superSub: 'Platform-wide tenant management, subscription plans, and hotel inquiries.',
    superClaimTitle: 'First-Run Super Admin Setup',
    superClaimDescPrefix: 'Set the password for',
    superClaimDescSuffix: 'to secure and enter the KAVRA Super Admin console.',
    superClaimPlaceholder: 'Choose password (8+ characters)',
    superClaimBtn: 'Set Password & Enter Console',
    superEmailLabel: 'Super Admin Email',
    superSignInBtn: 'Sign In as Super Admin',
    footerNote: 'KAVRA Smart Hospitality · Isolated Multi-Tenant Security',
  },
  fr: {
    back: 'Retour à KAVRA',
    hotelTab: 'Connexion Hôtel',
    createTab: 'Créer un Hôtel',
    superTab: 'Super Admin',
    hotelTitle: 'Portail Administrateur Hôtel',
    hotelSub: 'Connectez-vous pour gérer votre guide, le Wi-Fi, les chambres et les demandes clients.',
    demoClaimTitle: 'Activer la Démo Royal Palace Hotel',
    demoClaimDesc: 'Définissez un mot de passe pour le compte administrateur démo afin d’accéder au tableau de bord :',
    claimPlaceholder: 'Choisir un mot de passe (6+ caractères)',
    claimBtn: 'Activer & Ouvrir le Tableau de Bord',
    alreadyRegistered: 'Ou connectez-vous avec un autre compte hôtel',
    backToDemoSetup: 'Revenir à l’activation démo Royal Palace',
    emailLabel: 'E-mail de l’Hôtel',
    passwordLabel: 'Mot de passe',
    forgotLink: 'Mot de passe oublié ?',
    signInBtn: 'Se Connecter',
    noAccountPrompt: 'Nouveau sur KAVRA ?',
    noAccountCta: 'Créer votre espace hôtel',
    forgotTitle: 'Réinitialiser le Mot de Passe',
    forgotSub: 'Saisissez votre e-mail ou appliquez un code de récupération à 6 chiffres fourni par le Super Admin.',
    requestResetBtn: 'Voir les instructions',
    recoveryCodeLabel: 'Code de récupération (6 chiffres)',
    recoveryCodePlaceholder: 'ex. 482910',
    newPasswordLabel: 'Nouveau mot de passe (6+ car.)',
    confirmResetBtn: 'Valider & Se Connecter',
    backToSignIn: 'Retour à la connexion',
    createTitle: 'Créer un Espace Hôtel',
    createSub: 'Lancez votre guide QR public et votre console de gestion privée en quelques secondes.',
    hotelNameLabel: 'Nom de l’Hôtel *',
    hotelNamePlaceholder: 'ex. Dar Zellige',
    locationLabel: 'Ville & Pays *',
    locationPlaceholder: 'Marrakech, Maroc',
    ownerLabel: 'Propriétaire / Gérant *',
    ownerPlaceholder: 'Nom complet',
    planLabel: 'Offre Démo',
    adminEmailLabel: 'E-mail Administrateur *',
    createPassLabel: 'Mot de passe (6+ car.) *',
    createBtn: 'Créer le Compte Hôtel',
    superBadge: 'Console Plateforme Restreinte',
    superTitle: 'KAVRA Super Admin',
    superSub: 'Gestion multi-hôtels, offres tarifaires et demandes entrantes.',
    superClaimTitle: 'Configuration Initiale Super Admin',
    superClaimDescPrefix: 'Définissez le mot de passe pour',
    superClaimDescSuffix: 'afin de sécuriser et ouvrir la console Super Admin KAVRA.',
    superClaimPlaceholder: 'Choisir un mot de passe (8+ caractères)',
    superClaimBtn: 'Définir le Mot de Passe',
    superEmailLabel: 'E-mail Super Admin',
    superSignInBtn: 'Connexion Super Admin',
    footerNote: 'KAVRA Smart Hospitality · Sécurité Multi-Tenant Isolée',
  },
  ar: {
    back: 'العودة إلى KAVRA',
    hotelTab: 'دخول الفندق',
    createTab: 'إنشاء فندق',
    superTab: 'الإدارة العليا',
    hotelTitle: 'بوابة إدارة الفندق',
    hotelSub: 'سجّل الدخول لإدارة دليل الفندق الرقمي، شبكة الواي فاي، الغرف وطلبات الضيوف.',
    demoClaimTitle: 'تفعيل حساب فندق القصر الملكي التجريبي',
    demoClaimDesc: 'اختر كلمة مرور لحساب مدير الفندق التجريبي للدخول مباشرة إلى لوحة التحكم:',
    claimPlaceholder: 'اختر كلمة مرور (6 أحرف على الأقل)',
    claimBtn: 'تفعيل الدخول للوحة التحكم',
    alreadyRegistered: 'أو سجل الدخول بحساب فندق مسجل مسبقاً',
    backToDemoSetup: 'العودة لتفعيل حساب فندق القصر الملكي',
    emailLabel: 'البريد الإلكتروني للفندق',
    passwordLabel: 'كلمة المرور',
    forgotLink: 'نسيت كلمة المرور؟',
    signInBtn: 'تسجيل الدخول',
    noAccountPrompt: 'فندق جديد؟',
    noAccountCta: 'أنشئ حساب فندقك الآن',
    forgotTitle: 'استعادة كلمة المرور',
    forgotSub: 'أدخل بريدك الإلكتروني أو استخدم رمز الاسترداد المكون من 6 أرقام الصادر من الإدارة العليا.',
    requestResetBtn: 'عرض تعليمات الاستعادة',
    recoveryCodeLabel: 'رمز الاسترداد (6 أرقام)',
    recoveryCodePlaceholder: 'مثال: 482910',
    newPasswordLabel: 'كلمة المرور الجديدة (6 أحرف+)',
    confirmResetBtn: 'تحديث كلمة المرور والدخول',
    backToSignIn: 'العودة لتسجيل الدخول',
    createTitle: 'إنشاء مساحة عمل لفندق جديد',
    createSub: 'أنشئ دليلاً رقمياً برمز QR ولوحة تحكم خاصة بفندقك في ثوانٍ.',
    hotelNameLabel: 'اسم الفندق *',
    hotelNamePlaceholder: 'مثال: رياض الزليج',
    locationLabel: 'المدينة والبلد *',
    locationPlaceholder: 'مراكش، المغرب',
    ownerLabel: 'اسم المالك أو المدير *',
    ownerPlaceholder: 'الاسم الكامل',
    planLabel: 'الخطة التجريبية',
    adminEmailLabel: 'بريد المدير *',
    createPassLabel: 'كلمة المرور (6 أحرف على الأقل) *',
    createBtn: 'إنشاء حساب الفندق',
    superBadge: 'لوحة تحكم المنصة المقيدة',
    superTitle: 'لوحة الإدارة العليا KAVRA',
    superSub: 'إدارة الفنادق المشتركة، خطط الأسعار وطلبات الانضمام.',
    superClaimTitle: 'إعداد كلمة مرور الإدارة العليا لأول مرة',
    superClaimDescPrefix: 'عيّن كلمة مرور للحساب',
    superClaimDescSuffix: 'لتأمين الدخول إلى لوحة الإدارة العليا KAVRA.',
    superClaimPlaceholder: 'اختر كلمة مرور (8 أحرف على الأقل)',
    superClaimBtn: 'حفظ كلمة المرور والدخول',
    superEmailLabel: 'بريد الإدارة العليا',
    superSignInBtn: 'دخول الإدارة العليا',
    footerNote: 'KAVRA للضيافة الذكية · عزل وأمان كامل لكل فندق',
  },
};

export function AuthPortal({
  initialMode = 'hotel',
  lang = 'en',
  onChangeLang,
  onBack,
  onAuthenticated,
}: AuthPortalProps) {
  const [mode, setMode] = useState<'hotel' | 'super_admin' | 'register' | 'forgot'>(initialMode);
  const [showExistingLogin, setShowExistingLogin] = useState(false);
  const [bootstrap, setBootstrap] = useState<BootstrapStatus>({
    demoAdminClaimed: false,
    superAdminClaimed: false,
    demoEmail: 'concierge@royalpalace.ma',
    superAdminEmail: 'admin@kavra.io',
  });

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [claimPassword, setClaimPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [hotelName, setHotelName] = useState('');
  const [location, setLocation] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regPlan, setRegPlan] = useState<PlanName>('Professional');

  const [forgotEmail, setForgotEmail] = useState('');
  const [recoveryCode, setRecoveryCode] = useState('');
  const [recoveryNewPassword, setRecoveryNewPassword] = useState('');
  const [forgotResult, setForgotResult] = useState('');

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const copy = AUTH_COPY[lang];
  const isRtl = lang === 'ar';

  useEffect(() => {
    setMode(initialMode);
    setErrorMsg('');
    setShowPassword(false);
  }, [initialMode]);

  useEffect(() => {
    fetch('/api/auth/bootstrap-status', { credentials: 'include' })
      .then((r) => r.json())
      .then((data) => {
        if (data && typeof data.demoAdminClaimed === 'boolean') {
          setBootstrap(data);
          if (initialMode === 'super_admin') {
            setEmail(data.superAdminEmail);
          } else if (data.demoAdminClaimed) {
            setEmail(data.demoEmail);
          }
        }
      })
      .catch(() => {});
  }, [initialMode]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);
    try {
      const targetEmail =
        mode === 'super_admin' ? email || bootstrap.superAdminEmail : email;
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: targetEmail.trim(), password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Sign in failed.');
      } else {
        if (mode === 'super_admin' && data.user.role !== 'super_admin') {
          setErrorMsg('This account does not have Super Admin privileges.');
          return;
        }
        onAuthenticated(data.token, data.user);
      }
    } catch {
      setErrorMsg('Network error during sign in.');
    } finally {
      setLoading(false);
    }
  };

  const handleClaimDemo = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/claim-demo', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: claimPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not activate demo account.');
      } else {
        onAuthenticated(data.token, data.user);
      }
    } catch {
      setErrorMsg('Network error.');
    } finally {
      setLoading(false);
    }
  };

  const handleClaimSuperAdmin = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/claim-superadmin', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: claimPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not initialize Super Admin.');
      } else {
        onAuthenticated(data.token, data.user);
      }
    } catch {
      setErrorMsg('Network error.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/register-hotel', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          hotelName,
          location,
          ownerName,
          email: regEmail,
          password: regPassword,
          plan: regPlan,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Registration failed.');
      } else {
        onAuthenticated(data.token, data.user);
      }
    } catch {
      setErrorMsg('Network error.');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotInstructions = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setForgotResult('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: forgotEmail }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not process request.');
      } else {
        setForgotResult(data.message);
      }
    } catch {
      setErrorMsg('Network error.');
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmRecoveryCode = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/reset-password-confirm', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: forgotEmail,
          code: recoveryCode,
          newPassword: recoveryNewPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not reset password.');
      } else {
        onAuthenticated(data.token, data.user);
      }
    } catch {
      setErrorMsg('Network error.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="min-h-screen bg-[#F7F6FA] flex flex-col justify-between p-6">
      <div className="max-w-7xl w-full mx-auto flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#202027]/75 hover:text-[#101014] cursor-pointer"
        >
          <ArrowLeft className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
          {copy.back}
        </button>

        <div className="flex items-center gap-4">
          {onChangeLang && (
            <div className="inline-flex items-center p-0.5 rounded-lg bg-white border border-[#E7E4F0]">
              {(['en', 'fr', 'ar'] as LanguageCode[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeLang(code)}
                  className={`px-2 py-1 text-[11px] font-semibold rounded-md transition-colors cursor-pointer ${
                    lang === code ? 'bg-[#101014] text-white' : 'text-[#202027]/70 hover:text-[#101014]'
                  }`}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>
          )}
          <KavraLogo />
        </div>
      </div>

      <div className="max-w-md w-full mx-auto my-8 space-y-5">
        <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-white border border-[#E7E4F0]">
          <button
            type="button"
            onClick={() => {
              setMode('hotel');
              setErrorMsg('');
              if (bootstrap.demoAdminClaimed) setEmail(bootstrap.demoEmail);
            }}
            className={`py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              mode === 'hotel' || mode === 'forgot'
                ? 'bg-[#101014] text-white'
                : 'text-[#202027]/70 hover:text-[#101014]'
            }`}
          >
            {copy.hotelTab}
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setErrorMsg('');
            }}
            className={`py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              mode === 'register'
                ? 'bg-[#7138D8] text-white'
                : 'text-[#202027]/70 hover:text-[#101014]'
            }`}
          >
            {copy.createTab}
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('super_admin');
              setErrorMsg('');
              setEmail(bootstrap.superAdminEmail);
            }}
            className={`py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              mode === 'super_admin'
                ? 'bg-[#101014] text-white'
                : 'text-[#202027]/70 hover:text-[#101014]'
            }`}
          >
            {copy.superTab}
          </button>
        </div>

        <div className="rounded-3xl bg-white border border-[#E7E4F0] p-7 space-y-5">
          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
              {errorMsg}
            </div>
          )}

          {mode === 'hotel' && (
            <>
              <div className="space-y-1">
                <h1 className="text-xl font-semibold text-[#101014]">{copy.hotelTitle}</h1>
                <p className="text-xs text-[#202027]/65">{copy.hotelSub}</p>
              </div>

              {!bootstrap.demoAdminClaimed && !showExistingLogin && (
                <form
                  onSubmit={handleClaimDemo}
                  className="p-4 rounded-2xl bg-[#F7F6FA] border border-[#E7E4F0] space-y-3"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#7138D8]">
                    <KeyRound className="w-4 h-4 shrink-0" />
                    <span>{copy.demoClaimTitle}</span>
                  </div>
                  <p className="text-xs text-[#202027]/75 leading-relaxed">
                    {copy.demoClaimDesc}{' '}
                    <span className="font-mono font-medium" dir="ltr">
                      {bootstrap.demoEmail}
                    </span>
                  </p>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      autoComplete="new-password"
                      value={claimPassword}
                      onChange={(e) => setClaimPassword(e.target.value)}
                      placeholder={copy.claimPlaceholder}
                      className="w-full px-3.5 py-2.5 pe-10 rounded-xl bg-white border border-[#E2DFEC] text-sm focus:outline-none focus:border-[#7138D8]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label="Toggle password visibility"
                      className="absolute inset-y-0 end-2.5 flex items-center text-[#202027]/50 hover:text-[#101014] cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-2.5 rounded-xl text-xs font-semibold bg-[#7138D8] text-white hover:bg-[#5E2BC0] disabled:opacity-50 transition-colors cursor-pointer"
                  >
                    {loading ? '...' : copy.claimBtn}
                  </button>
                </form>
              )}

              {!bootstrap.demoAdminClaimed && !showExistingLogin ? (
                <button
                  type="button"
                  onClick={() => {
                    setShowExistingLogin(true);
                    setEmail('');
                  }}
                  className="w-full text-center text-xs font-medium text-[#7138D8] hover:underline cursor-pointer"
                >
                  {copy.alreadyRegistered}
                </button>
              ) : (
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-[#202027]/75 mb-1.5">
                      {copy.emailLabel}
                    </label>
                    <input
                      type="email"
                      required
                      autoComplete="email"
                      dir="ltr"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="owner@hotel.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2DFEC] text-sm focus:outline-none focus:border-[#7138D8]"
                    />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-xs font-medium text-[#202027]/75">
                        {copy.passwordLabel}
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setMode('forgot');
                          setForgotEmail(email);
                          setErrorMsg('');
                        }}
                        className="text-xs font-medium text-[#7138D8] hover:underline cursor-pointer"
                      >
                        {copy.forgotLink}
                      </button>
                    </div>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full px-3.5 py-2.5 pe-10 rounded-xl border border-[#E2DFEC] text-sm focus:outline-none focus:border-[#7138D8]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        aria-label="Toggle password visibility"
                        className="absolute inset-y-0 end-2.5 flex items-center text-[#202027]/50 hover:text-[#101014] cursor-pointer"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 rounded-xl text-sm font-semibold bg-[#101014] text-white hover:bg-[#7138D8] disabled:opacity-50 transition-colors cursor-pointer"
                  >
                    {loading ? '...' : copy.signInBtn}
                  </button>

                  {!bootstrap.demoAdminClaimed && showExistingLogin && (
                    <button
                      type="button"
                      onClick={() => setShowExistingLogin(false)}
                      className="w-full text-center text-xs font-medium text-[#202027]/70 hover:text-[#7138D8] cursor-pointer"
                    >
                      {copy.backToDemoSetup}
                    </button>
                  )}
                </form>
              )}

              <div className="pt-3 border-t border-[#ECE9F4] text-center text-xs text-[#202027]/65">
                {copy.noAccountPrompt}{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode('register');
                    setErrorMsg('');
                  }}
                  className="font-semibold text-[#7138D8] hover:underline cursor-pointer"
                >
                  {copy.noAccountCta}
                </button>
              </div>
            </>
          )}

          {mode === 'forgot' && (
            <div className="space-y-4">
              <div className="space-y-1">
                <h1 className="text-xl font-semibold text-[#101014]">{copy.forgotTitle}</h1>
                <p className="text-xs text-[#202027]/65">{copy.forgotSub}</p>
              </div>

              {forgotResult && (
                <div className="p-3.5 rounded-xl bg-[#F7F6FA] border border-[#E7E4F0] text-xs text-[#202027] leading-relaxed">
                  {forgotResult}
                </div>
              )}

              <form onSubmit={handleConfirmRecoveryCode} className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-[#202027]/75 mb-1">
                    {copy.emailLabel}
                  </label>
                  <input
                    type="email"
                    required
                    dir="ltr"
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    placeholder="owner@hotel.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2DFEC] text-sm focus:outline-none focus:border-[#7138D8]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#202027]/75 mb-1">
                    {copy.recoveryCodeLabel}
                  </label>
                  <input
                    type="text"
                    required
                    dir="ltr"
                    value={recoveryCode}
                    onChange={(e) => setRecoveryCode(e.target.value)}
                    placeholder={copy.recoveryCodePlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2DFEC] font-mono text-sm focus:outline-none focus:border-[#7138D8]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#202027]/75 mb-1">
                    {copy.newPasswordLabel}
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      value={recoveryNewPassword}
                      onChange={(e) => setRecoveryNewPassword(e.target.value)}
                      className="w-full px-3.5 py-2.5 pe-10 rounded-xl border border-[#E2DFEC] text-sm focus:outline-none focus:border-[#7138D8]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label="Toggle password visibility"
                      className="absolute inset-y-0 end-2.5 flex items-center text-[#202027]/50 hover:text-[#101014] cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 rounded-xl text-sm font-semibold bg-[#7138D8] text-white hover:bg-[#5E2BC0] disabled:opacity-50 transition-colors cursor-pointer"
                >
                  {loading ? '...' : copy.confirmResetBtn}
                </button>
              </form>

              <form onSubmit={handleForgotInstructions}>
                <button
                  type="submit"
                  disabled={loading || !forgotEmail.includes('@')}
                  className="w-full py-2 rounded-xl text-xs font-medium border border-[#E2DFEC] text-[#202027]/80 hover:border-[#7138D8] disabled:opacity-50 cursor-pointer"
                >
                  {copy.requestResetBtn}
                </button>
              </form>

              <button
                type="button"
                onClick={() => setMode('hotel')}
                className="w-full text-xs font-medium text-[#7138D8] hover:underline cursor-pointer"
              >
                {copy.backToSignIn}
              </button>
            </div>
          )}

          {mode === 'register' && (
            <form onSubmit={handleRegister} className="space-y-4">
              <div className="space-y-1">
                <h1 className="text-xl font-semibold text-[#101014]">{copy.createTitle}</h1>
                <p className="text-xs text-[#202027]/65">{copy.createSub}</p>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#202027]/75 mb-1">
                    {copy.hotelNameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={hotelName}
                    onChange={(e) => setHotelName(e.target.value)}
                    placeholder={copy.hotelNamePlaceholder}
                    className="w-full px-3 py-2 rounded-xl border border-[#E2DFEC] text-sm focus:outline-none focus:border-[#7138D8]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#202027]/75 mb-1">
                    {copy.locationLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder={copy.locationPlaceholder}
                    className="w-full px-3 py-2 rounded-xl border border-[#E2DFEC] text-sm focus:outline-none focus:border-[#7138D8]"
                  />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#202027]/75 mb-1">
                    {copy.ownerLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={ownerName}
                    onChange={(e) => setOwnerName(e.target.value)}
                    placeholder={copy.ownerPlaceholder}
                    className="w-full px-3 py-2 rounded-xl border border-[#E2DFEC] text-sm focus:outline-none focus:border-[#7138D8]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#202027]/75 mb-1">
                    {copy.planLabel}
                  </label>
                  <select
                    value={regPlan}
                    onChange={(e) => setRegPlan(e.target.value as PlanName)}
                    className="w-full px-3 py-2 rounded-xl border border-[#E2DFEC] text-sm bg-white focus:outline-none focus:border-[#7138D8]"
                  >
                    <option value="Starter">Starter</option>
                    <option value="Professional">Professional</option>
                    <option value="Premium">Premium</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#202027]/75 mb-1">
                  {copy.adminEmailLabel}
                </label>
                <input
                  type="email"
                  required
                  autoComplete="email"
                  dir="ltr"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="owner@property.com"
                  className="w-full px-3.5 py-2 rounded-xl border border-[#E2DFEC] text-sm focus:outline-none focus:border-[#7138D8]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#202027]/75 mb-1">
                  {copy.createPassLabel}
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    autoComplete="new-password"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    className="w-full px-3.5 py-2 pe-10 rounded-xl border border-[#E2DFEC] text-sm focus:outline-none focus:border-[#7138D8]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label="Toggle password visibility"
                    className="absolute inset-y-0 end-2.5 flex items-center text-[#202027]/50 hover:text-[#101014] cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl text-sm font-semibold bg-[#7138D8] text-white hover:bg-[#5E2BC0] disabled:opacity-50 transition-colors cursor-pointer"
              >
                {loading ? '...' : copy.createBtn}
              </button>
            </form>
          )}

          {mode === 'super_admin' && (
            <>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#7138D8]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>{copy.superBadge}</span>
                </div>
                <h1 className="text-xl font-semibold text-[#101014]">{copy.superTitle}</h1>
                <p className="text-xs text-[#202027]/65">{copy.superSub}</p>
              </div>

              {!bootstrap.superAdminClaimed ? (
                <form
                  onSubmit={handleClaimSuperAdmin}
                  className="p-4 rounded-2xl bg-[#F7F6FA] border border-[#E7E4F0] space-y-3"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#101014]">
                    <Lock className="w-4 h-4 text-[#7138D8]" />
                    <span>{copy.superClaimTitle}</span>
                  </div>
                  <p className="text-xs text-[#202027]/75 leading-relaxed">
                    {copy.superClaimDescPrefix}{' '}
                    <span className="font-mono" dir="ltr">
                      {bootstrap.superAdminEmail}
                    </span>{' '}
                    {copy.superClaimDescSuffix}
                  </p>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={8}
                      autoComplete="new-password"
                      value={claimPassword}
                      onChange={(e) => setClaimPassword(e.target.value)}
                      placeholder={copy.superClaimPlaceholder}
                      className="w-full px-3.5 py-2.5 pe-10 rounded-xl bg-white border border-[#E2DFEC] text-sm focus:outline-none focus:border-[#7138D8]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label="Toggle password visibility"
                      className="absolute inset-y-0 end-2.5 flex items-center text-[#202027]/50 hover:text-[#101014] cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-2.5 rounded-xl text-xs font-semibold bg-[#101014] text-white hover:bg-[#7138D8] disabled:opacity-50 transition-colors cursor-pointer"
                  >
                    {loading ? '...' : copy.superClaimBtn}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-[#202027]/75 mb-1.5">
                      {copy.superEmailLabel}
                    </label>
                    <input
                      type="email"
                      required
                      autoComplete="email"
                      dir="ltr"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2DFEC] text-sm focus:outline-none focus:border-[#7138D8]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#202027]/75 mb-1.5">
                      {copy.passwordLabel}
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-3.5 py-2.5 pe-10 rounded-xl border border-[#E2DFEC] text-sm focus:outline-none focus:border-[#7138D8]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        aria-label="Toggle password visibility"
                        className="absolute inset-y-0 end-2.5 flex items-center text-[#202027]/50 hover:text-[#101014] cursor-pointer"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 rounded-xl text-sm font-semibold bg-[#101014] text-white hover:bg-[#7138D8] disabled:opacity-50 transition-colors cursor-pointer"
                  >
                    {loading ? '...' : copy.superSignInBtn}
                  </button>
                </form>
              )}
            </>
          )}
        </div>
      </div>

      <div className="text-center text-xs text-[#202027]/50">{copy.footerNote}</div>
    </div>
  );
}
