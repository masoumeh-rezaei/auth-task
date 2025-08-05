// LogIn
export interface LoginFormValues {
    phone: string;
    email: string;
    password: string;
}

//user
export interface User {
    name: {
        first: string;
        last: string;
    };
    email: string;
    picture: {
        large: string;
        medium: string;
        thumbnail: string;
    };
    phone: string;
}

