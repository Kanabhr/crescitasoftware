"use client";
import { CroseIcon, DribbleIcon, InstragramIcon, YoutubeIcon } from '@/svg';
import BrandLogo from '@/components/common/BrandLogo';
import useGlobalContext from '@/hooks/useContext';
import MobileMenus from '../layout/MobileMenus';
import Link from 'next/link';
import { SOCIAL_URLS } from '@/data/footer-data';

const OffCanvasPanel = () => {
    const { isPrimaryOffcanvasOpen, setIsPrimaryOffcanvasOpen, togglePrimaryOffcanvas } = useGlobalContext();

    return (
        <>
            <div className="tp-offcanvas-area">
                <div className={`tp-offcanvas ${isPrimaryOffcanvasOpen ? "opened" : ""}`}>
                    <div className="tp-offcanvas-top d-flex align-items-center justify-content-between">
                        <div className="tp-offcanvas-logo">
                            <BrandLogo />
                        </div>
                        <div className="tp-offcanvas-close-btn">
                            <button onClick={togglePrimaryOffcanvas} className="close-btn">
                                <CroseIcon />
                            </button>
                        </div>
                    </div>
                    <div className="tp-offcanvas-content d-none d-xl-block">
                        <h3 className="tp-offcanvas-title">Hello There!</h3>
                        <p>We at Crescita Ensure we deliver quality </p>
                    </div>
                    <div className="tp-offcanvas-menu d-xl-none">
                        <nav>
                            <MobileMenus onNavigate={() => setIsPrimaryOffcanvasOpen(false)} />
                        </nav>
                    </div>
                    <div className="tp-offcanvas-contact">
                        <h3 className="tp-offcanvas-title sm">Information</h3>
                        <ul>
                            <li><Link href="tel:(+91) 9203784927">(+91) 9203784927</Link></li>
                            <li><Link href="mailto:info@crescitasoftware.com">info@crescitasoftware.com</Link></li>
                            <li><Link href="#">Rajeev Nagar, Cherital, Jabalpur, Madhya Pradesh, India - 482002</Link></li>
                        </ul>
                    </div>
                    <div className="tp-offcanvas-social">
                        <h3 className="tp-offcanvas-title sm">Follow Us</h3>
                        <ul>
                            <li>
                                <Link href={SOCIAL_URLS.Instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                                    <InstragramIcon />
                                </Link>
                            </li>
                            <li>
                                <Link href={SOCIAL_URLS.Dribbble} target="_blank" rel="noopener noreferrer" aria-label="Dribbble">
                                    <DribbleIcon />
                                </Link>
                            </li>
                            <li>
                                <Link href={SOCIAL_URLS.YouTube} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                                    <YoutubeIcon />
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* overlay */}
            <div
                onClick={togglePrimaryOffcanvas}
                className={`body-overlay ${isPrimaryOffcanvasOpen ? "apply" : ""}`}
            />
        </>
    );
};

export default OffCanvasPanel;
