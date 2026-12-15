export interface Settings{
    _id:string,
    bsName:string,
    bsAddress:string,
    bsEmail:string,
    bsContact:string,
    bsLogo:string,
    bsSlogan:string,
    bsSocialMediaLinks:{
        facebook:string,
        // twitter:string,
        instagram:string,
        website:string,
        // linkedin:string
    },
    createdAt:Date,
    updatedAt:Date
}

export interface BusinessProfileRequest{
    bsName:string,
    bsAddress:string,
    bsEmail:string,
    bsContact:string,
    bsLogo:string,
    bsSlogan:string,
    bsSocialMediaLinks:{
        facebook:string,
        // twitter:string,
        instagram:string,
        website:string,
        // linkedin:string
    }
}