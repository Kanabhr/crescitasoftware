"use client";
import { BehanceIcon, CroseIcon, DribbleIcon, InstragramIcon, YoutubeIcon } from '@/svg';
import PhotoProviderWrapper from '@/provider/PhotoProviderWrapper';
import BrandLogo from '@/components/common/BrandLogo';
import useGlobalContext from '@/hooks/useContext';
import MobileMenus from '../layout/MobileMenus';
import { PhotoView } from 'react-photo-view';
import { ImageDT } from '@/types/custom-dt';
import Image from 'next/image';
import Link from 'next/link';

const galleryImages: ImageDT[] = [
    { id: 1, imgSrc: "/assets/img/offcanvas/offcanvas-1.jpg" },
    { id: 2, imgSrc: "/assets/img/offcanvas/offcanvas-2.jpg" },
    { id: 3, imgSrc: "/assets/img/offcanvas/offcanvas-3.jpg" },
    { id: 4, imgSrc: "/assets/img/offcanvas/offcanvas-4.jpg" }
];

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
                    <div className="tp-offcanvas-gallery d-none d-xl-block">
                        <div className="row gx-2">
                            <PhotoProviderWrapper>
                                {galleryImages.map((image: ImageDT) => (
                                    <div className="col-md-3 col-3" key={image.id}>
                                        <div className="tp-offcanvas-gallery-img fix">
                                            <PhotoView src={image.imgSrc}>
                                                <Image style={{ width: "auto", height: "auto" }} width={82} height={82} src={image.imgSrc} alt={`gallery image${image.id}`} />
                                            </PhotoView>
                                        </div>
                                    </div>
                                ))}
                            </PhotoProviderWrapper>
                        </div>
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
                                <Link href="#"><InstragramIcon /></Link>
                            </li>
                            <li>
                                <Link href="#"><DribbleIcon /></Link>
                            </li>
                            <li>
                                <Link href="#"><BehanceIcon /></Link>
                            </li>
                            <li>
                                <Link href="#"><YoutubeIcon /></Link>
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