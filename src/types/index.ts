import { ReactNode } from "react";

export interface HeroContent {
    heading: {
        line1: string;
        line2: string;
    };
    paragraph: string;
    buttons: {
        primary: string;
        secondary: string;
    };
}

export interface BrandStoryContent {
    tagline: string;
    heading: string;
    paragraphs: string[];
    features: string[];
}

export interface Feature {
    title: string;
    description: string;
    className: string;
    img: string;
    id: string;
}

export interface ProductBentoContent {
    heading: string;
    paragraph: string;
    button: string;
    features: Feature[];
}

export interface Product {
    title: string;
    subtitle: string;
    image: string;
    link: string;
}

export interface ProductGridContent {
    heading: string;
    button: string;
    products: Product[];
}

export interface SpecContentData {
    description: string;
    data?: { label: string; value: string }[];
    list?: string[];
    action?: string;
}

export interface Spec {
    title: string;
    content: string | SpecContentData | ReactNode;
}

export interface TechnicalSpecsContent {
    tagline: string;
    heading: {
        line1: string;
        line2: string;
    };
    paragraph: string;
    specs: Spec[];
}
