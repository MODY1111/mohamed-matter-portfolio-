"use client";

import Image from "next/image";
import { ImageSwitch } from "./ImageSwitch";
import { profile } from "@/data/profile";
import { useLanguage } from "@/i18n/LanguageContext";
import { translations } from "@/i18n/translations";

const CV_PATH = "/Mohamed_Matter_CV.pdf";

type UserSidebarProps = {
    variant?: "v1" | "v2" | "v3";
};

export function UserSidebar({ variant = "v1" }: UserSidebarProps) {
    const showMetaLeft = variant !== "v2";
    const dotIsInline = variant === "v2";
    const { lang } = useLanguage();
    const t = translations[lang];
    return (
        <div className="sidebar-user">
            <div className="wrap">
                <div className="user-image">
                    <div className="image">
      
                          {/* <Image
                           width={468}
                            height={856}
                            src="/assets/images/avatar/avatar.png"
                            alt="Avatar"
                             priority
                          /> */}
                      
                        <img
                            width={468}
                            height={856}
                            src="/assets/images/avatar/avatar.webp"
                            alt="Mohamed Matter"
          
                        />
                    </div>
              
                    {showMetaLeft && (
                        <div className="meta-left d-none d-sm-block">
                            <div className="bg-item-svg">
                                <ImageSwitch
                                    light="/assets/images/item/vector-user.svg"
                                    dark="/assets/images/item/vector-user_dark.svg"
                                    width={32}
                                    height={227}
                                />
                            </div>
                            <p className="avaiable-dot vertical text-body-3 text-black-72 fw-medium">
                                <span className="text-vertical">
                                    {t.sidebar.availableForWork}
                                </span>
                                <span className="dot" />
                            </p>
                        </div>
                    )}
                </div>
                <div className="user-logo d-none d-lg-block">
                    <ImageSwitch
                        light="/assets/images/logo/logo-mvp.svg"
                        dark="/assets/images/logo/logo-mvp-dark.svg"
                        width={81}
                        height={40}
                    />
                </div>
                <ul className="tf-social-icon-2 user-social d-grid">
                    {profile.socials.map((s) => (
                        <li key={s.label}>
                            <a href={s.href} aria-label={s.label} target="_blank" rel="noopener noreferrer">
                                {s.label === "Behance" ? (
                                    <svg width="20" height="20" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <circle cx="12" cy="12" r="12" fill="#1769FF" />
                                        <text
                                            x="12"
                                            y="15.5"
                                            textAnchor="middle"
                                            fontFamily="Helvetica, Arial, sans-serif"
                                            fontWeight="700"
                                            fontSize="10.5"
                                            fill="#fff"
                                        >
                                            Bē
                                        </text>
                                    </svg>
                                ) : (
                                    <i className={`icon ${s.icon}`} />
                                )}
                            </a>
                        </li>
                    ))}
                </ul>
                <div className="user-info">
                    <p
                        className={
                            dotIsInline
                                ? "avaiable-dot text-body-3 text-white-72 fw-medium"
                                : "avaiable-dot text-body-3 fw-medium d-sm-none"
                        }
                    >
                        <span className="dot" />
                        <span>{t.sidebar.availableForWork}</span>
                    </p>
                    <h5 className="greeting letter-space--2 text-white animationtext clip">
                        {t.sidebar.greeting}{" "}
                        <span className="cd-words-wrapper">
                            {profile.rotatingNames[lang].map((name, i) => (
                                <span
                                    key={i}
                                    className={`item-text ${i === 0 ? "is-visible" : "is-hidden"}`}
                                >
                                    {name}
                                </span>
                            ))}
                        </span>
                    </h5>
                    <p className="introduce text-white-56 letter-space--05 text-body-3">
                        {profile.introBio[lang]}
                    </p>
                    <div className="br-line" />
                    <div className="action-group">
                        {/* Goes to the contact section (form, email, LinkedIn, CV):
                            a bare mailto: does nothing for visitors without a mail app. */}
                        <a href="#contact" className="tf-btn-action scroll-link">
                            <span className="ic-wrap" aria-hidden="true">
                                <i className="icon icon-arrow-right-top" />
                            </span>
                            <span className="text text-body-3 letter-space--05 fw-medium">
                                {t.sidebar.talk}
                            </span>
                            <span className="ic-wrap" aria-hidden="true">
                                <i className="icon icon-arrow-right-top" />
                            </span>
                        </a>
                        <a href={CV_PATH} download className="action-down">
                            <i className="icon icon-download" />
                            <span className="text-body-3">{t.sidebar.downloadCv}</span>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
