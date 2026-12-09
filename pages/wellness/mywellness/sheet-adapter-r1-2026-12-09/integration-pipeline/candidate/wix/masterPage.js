import wixWindowFrontend from 'wix-window-frontend';
import {loadMyWellnessConfig} from 'public/matrixMyWellnessData';
import {buildMyWellnessMenuItems,replaceMyWellnessMenuChildren} from 'public/matrixMyWellnessMenu';

// Global footer and navigation: consolidated main-domain SEO links
$w.onReady(async function () {
  try {
    $w("#text33").html = '<p style="margin:0;text-align:center;color:#ffffff;font-size:14px;line-height:1.55;">© 2026 Matrix Massage &amp; Bodywork · Salem Lakes, WI<br>(262) 939-9325 · 24804 75th St, Salem, WI 53168<br><a href="/massage-therapy-services-salem-wi" target="_self" style="color:#ffffff;text-decoration:underline;">Massage Therapy</a> · <a href="https://www.matrixmassage.net/custom-facials-salem-wi" target="_self" style="color:#ffffff;text-decoration:underline;">Custom Facials</a> · <a href="/japanese-head-spa-salem-wi" target="_self" style="color:#ffffff;text-decoration:underline;">Japanese Head Spa</a> · <a href="https://www.matrixmassage.net/about-5#ma-visit" target="_self" style="color:#ffffff;text-decoration:underline;">Contact &amp; Visit</a></p>';
  } catch (error) { console.error("Footer primary links failed", error); }

  try {
    $w("#text44").html = '<p style="margin:0;text-align:center;color:#ffffff;font-size:14px;line-height:1.6;"><em>One Salem studio serving Salem Lakes, Paddock Lake, Bristol, Twin Lakes, Kenosha County, Union Grove and nearby Antioch, Illinois.</em><br><br>Plan <a href="/massage-near-union-grove-wi" target="_self" style="color:#ffffff;text-decoration:underline;">massage near Union Grove</a>, <a href="/facials-near-antioch-il" target="_self" style="color:#ffffff;text-decoration:underline;">facials near Antioch</a>, <a href="/japanese-head-spa-near-bristol-wi" target="_self" style="color:#ffffff;text-decoration:underline;">Japanese Head Spa near Bristol</a>, or <a href="/spa-services-near-paddock-lake-wi" target="_self" style="color:#ffffff;text-decoration:underline;">spa services near Paddock Lake</a>. All appointments are provided at Matrix Massage &amp; Bodywork in Salem, Wisconsin.</p>';
  } catch (error) { console.error("Footer local links failed", error); }

  // Reviewed navigation; unresolved shop and package destinations remain omitted.
  const MATRIX_MENU = [
  {
    "id": "services",
    "label": "Services",
    "menuItems": [
      {
        "id": "group-massage",
        "label": "Massage & Bodywork",
        "menuItems": [
          {
            "id": "therapeutic",
            "label": "Therapeutic Massage",
            "link": "https://www.matrixmassage.net/massage-therapy-services-salem-wi",
            "target": "_self"
          },
          {
            "id": "deep-tissue",
            "label": "Deep Tissue",
            "link": "https://www.matrixmassage.net/deep-tissue-massage-salem-wi",
            "target": "_self"
          },
          {
            "id": "swedish",
            "label": "Swedish Massage",
            "link": "https://www.matrixmassage.net/swedish-massage-salem-wi",
            "target": "_self"
          },
          {
            "id": "lymphatic",
            "label": "Lymphatic Drainage",
            "link": "https://www.matrixmassage.net/manual-lymphatic-drainage-massage-salem-wi",
            "target": "_self"
          }
        ]
      },
      {
        "id": "group-facials",
        "label": "Facials & Advanced Skin Care",
        "menuItems": [
          {
            "id": "custom-facials",
            "label": "Custom Facials",
            "link": "https://www.matrixmassage.net/custom-facials-salem-wi",
            "target": "_self"
          },
          {
            "id": "specialty-facials",
            "label": "Specialty Facials",
            "link": "https://www.matrixmassage.net/custom-facials-salem-wi#facial-menu",
            "target": "_self"
          },
          {
            "id": "dermaplaning",
            "label": "Dermaplaning",
            "link": "https://www.matrixmassage.net/custom-facials-salem-wi#facial-menu",
            "target": "_self"
          },
          {
            "id": "facial-enhancements",
            "label": "Facial Enhancements",
            "link": "https://www.matrixmassage.net/custom-facials-salem-wi",
            "target": "_self"
          }
        ]
      },
      {
        "id": "group-relaxation",
        "label": "Spa Relaxation & Recovery",
        "menuItems": [
          {
            "id": "head-spa",
            "label": "Japanese Head Spa",
            "link": "https://www.matrixmassage.net/japanese-head-spa-salem-wi",
            "target": "_self"
          },
          {
            "id": "asmr",
            "label": "ASMR",
            "link": "https://book.squareup.com/appointments/m9m6r64pq02ode/location/LGNQ4P8GPMSEQ/services/4AWH7F7ZFJOSPZSYHP5XOVU7",
            "target": "_self"
          },
          {
            "id": "infrared-sauna",
            "label": "Infrared Sauna",
            "link": "https://www.matrixmassage.net/infrared-sauna-salem-wi",
            "target": "_self"
          },
          {
            "id": "red-light",
            "label": "Red Light Therapy",
            "link": "https://www.matrixmassage.net/red-light-therapy-salem-wi",
            "target": "_self"
          },
          {
            "id": "recovery",
            "label": "Recovery Sessions",
            "link": "https://www.matrixmassage.net/wellness-biotech-services-salem-wi",
            "target": "_self"
          }
        ]
      },
      {
        "id": "group-beauty",
        "label": "Beauty & Aesthetics",
        "menuItems": [
          {
            "id": "lashes",
            "label": "Lash Extensions",
            "link": "https://www.matrixmassage.net/eyelash-extensions-salem-wi",
            "target": "_self"
          },
          {
            "id": "waxing",
            "label": "Waxing",
            "link": "https://www.matrixmassage.net/waxing-salem-wi",
            "target": "_self"
          }
        ]
      }
    ]
  },
  {
    "id": "health",
    "label": "Health & Wellness",
    "link": "https://www.matrixmassage.net/health-wellness",
    "target": "_self",
    "menuItems": [
      {
        "id": "primary-care",
        "label": "Primary Care",
        "link": "https://www.matrixmassage.net/health-wellness#mw-primary-care",
        "target": "_self"
      },
      {
        "id": "hormones",
        "label": "Hormones · Testosterone Care",
        "link": "https://www.matrixmassage.net/health-wellness#mw-mens-hormones",
        "target": "_self"
      },
      {
        "id": "peptides",
        "label": "Peptides & Wellness",
        "link": "https://www.matrixmassage.net/health-wellness#mw-peptides",
        "target": "_self"
      },
      {
        "id": "weight-loss",
        "label": "Weight Loss",
        "link": "https://www.matrixmassage.net/health-wellness#mw-weight-loss",
        "target": "_self"
      },
      {
        "id": "mens-health",
        "label": "Men’s Health",
        "link": "https://www.matrixmassage.net/health-wellness#mw-mens-hormones",
        "target": "_self"
      },
      {
        "id": "womens-health",
        "label": "Women’s Health",
        "link": "https://www.matrixmassage.net/health-wellness#mw-womens-health",
        "target": "_self"
      },
      {
        "id": "womens-hormones",
        "label": "Women’s Hormones",
        "link": "https://www.matrixmassage.net/health-wellness#mw-womens-health",
        "target": "_self"
      },
      {
        "id": "hair-loss",
        "label": "Hair Loss",
        "link": "https://www.matrixmassage.net/health-wellness#mw-hair-scalp",
        "target": "_self"
      },
      {
        "id": "dna-testing",
        "label": "DNA Testing",
        "link": "https://www.matrixmassage.net/health-wellness#mw-labs",
        "target": "_self"
      },
      {
        "id": "urgent-care",
        "label": "Urgent Care",
        "link": "https://www.matrixmassage.net/health-wellness#mw-urgent-care",
        "target": "_self"
      },
      {
        "id": "behavioral-health",
        "label": "Behavioral Health",
        "link": "https://www.matrixmassage.net/health-wellness#mw-mental-health",
        "target": "_self"
      },
      {
        "id": "counseling",
        "label": "Counseling",
        "link": "https://www.matrixmassage.net/health-wellness#mw-counseling",
        "target": "_self"
      },
      {
        "id": "dermatology",
        "label": "Dermatology",
        "link": "https://www.matrixmassage.net/health-wellness#mw-dermatology",
        "target": "_self"
      },
      {
        "id": "veterinary-care",
        "label": "Veterinary Care",
        "link": "https://www.matrixmassage.net/health-wellness#mw-veterinary-care",
        "target": "_self"
      },
      {
        "id": "all-medications",
        "label": "All MyWellness Options",
        "link": "https://www.matrixmassage.net/health-wellness",
        "target": "_self"
      }
    ]
  },
  {
    "id": "shop",
    "label": "Shop",
    "menuItems": [
      {
        "id": "supplements",
        "label": "Supplements",
        "link": "https://www.matrixmassage.net/supplements",
        "target": "_self"
      }
    ]
  },
  {
    "id": "gifts",
    "label": "Gift Cards & Packages",
    "menuItems": [
      {
        "id": "gift-cards",
        "label": "Gift Cards",
        "link": "https://www.matrixmassage.net/massage-spa-gift-cards-salem-wi",
        "target": "_self"
      }
    ]
  },
  {
    "id": "booking",
    "label": "Book Now",
    "link": "https://www.matrixmassage.net/book-appointments-salem-wi",
    "target": "_self",
    "menuItems": [
      {
        "id": "book-online",
        "label": "Book Online",
        "link": "https://book.squareup.com/appointments/m9m6r64pq02ode/location/LGNQ4P8GPMSEQ/services",
        "target": "_self"
      },
      {
        "id": "last-minute",
        "label": "Last-Minute Appointments",
        "link": "https://www.matrixmassage.net/last-minute-appointments-salem-wi",
        "target": "_self"
      }
    ]
  }
];
  const copyMenu = (items) => items.map((item) => {
    const copy = { ...item };
    if (Array.isArray(item.menuItems)) copy.menuItems = copyMenu(item.menuItems);
    return copy;
  });

  try {
    if (wixWindowFrontend.formFactor === "Mobile") {
      const mobileMenu = $w("#expandableMenu1");
      const serviceCategories = MATRIX_MENU.find((item) => item.id === "services").menuItems;
      const mobileServiceCategories = serviceCategories.map((category) => ({
        ...category,
        label: category.id === "group-facials" ? "Facials & Skin Care"
          : category.id === "group-relaxation" ? "Spa & Recovery"
          : category.label
      }));
      const mobileRoot = [
        ...mobileServiceCategories,
        ...MATRIX_MENU.filter((item) => item.id !== "services")
      ];
      mobileMenu.menuItems = copyMenu(mobileRoot);
    } else {
      $w("#horizontalMenu3").menuItems = copyMenu(MATRIX_MENU);
    }
  } catch (error) { console.error("Navigation menu setup failed", error); }
  // Additive current-source adapter. The original release1688 menu above is the
  // initial/outage fallback. Only the Health & Wellness children can change.
  const mwBrowser = wixWindowFrontend.rendering.env === 'browser';
  const mwPreview = wixWindowFrontend.viewMode === 'Preview';
  let mwMenuSignature = JSON.stringify(MATRIX_MENU.find(item => item.id === 'health').menuItems);
  let mwMenuTimer;
  async function refreshMyWellnessMenu() {
    try {
      const config = await loadMyWellnessConfig({preview:mwPreview,browser:mwBrowser});
      const children = buildMyWellnessMenuItems(config);
      const signature = JSON.stringify(children);
      if (signature !== mwMenuSignature) {
        const menu = $w(wixWindowFrontend.formFactor === 'Mobile' ? '#expandableMenu1' : '#horizontalMenu3');
        menu.menuItems = replaceMyWellnessMenuChildren(menu.menuItems, children);
        mwMenuSignature = signature;
      }
    } catch (_) {
      // Keep the reviewed initial menu or the last validated session menu.
    } finally {
      if (mwBrowser) {
        clearTimeout(mwMenuTimer);
        mwMenuTimer = setTimeout(refreshMyWellnessMenu, 30000);
      }
    }
  }
  await refreshMyWellnessMenu();
});
