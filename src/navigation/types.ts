export type AuthStackParamList = {
  Login: undefined;
  Signup: undefined;
  OtpScreen: {
    name: string;
    email: string;
    password: string;
    phone: string;
    city: string;
    designation: string;
    speciality: string;
    mci_number: string;
    is_company_employee: boolean;
  };
};

export type RootStackParamList = {
  Auth: undefined;
  MainTabs: undefined;
  OtpScreen: {
    name: string;
    email: string;
    password: string;
    phone: string;
    city: string;
    designation: string;
    speciality: string;
    mci_number: string;
    is_company_employee: boolean;
  };
};

export type MainTabParamList = {
  Home: undefined;
  Profile: undefined;
};