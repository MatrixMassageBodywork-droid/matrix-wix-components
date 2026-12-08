/* Matrix facial landing page — crawlable Custom Element markup only.
   Page title/meta/social/schema/canonical are already managed in Wix SEO backend.
   Required Wix element ID: #matrixFacialLanding
*/

const SEO_MARKUP = `
<article>
  <header>
    <p>Matrix Massage &amp; Bodywork · Spa &amp; Beauty Services · Luxe Lift</p>
    <p>FIRM · BRIGHTEN · REFRESH</p>
    <h1>Circadia Luxe Lift Facial Near Antioch, Illinois</h1>
    <p>Looking for a results-focused facial near Antioch for skin that appears dull, tired, less firm or not quite as lifted as it used to? Matrix Massage &amp; Bodywork offers the professional Circadia Luxe Lift Facial just across the Wisconsin border in Salem.</p>
    <p>This layered facial combines professional cleansing, Raspberry Enzyme exfoliation, a Firming Peptide Mask and hydration-focused finishing care for a visibly fresher, brighter and firmer-looking complexion.</p>
    <p><a href="https://www.matrixmassage.net/book-appointments-salem-wi">Book the Luxe Lift Facial</a> · <a href="https://www.matrixmassage.net/custom-facials-salem-wi">View All Matrix Facial Services</a></p>
  </header>

  <section>
    <h2>A Firming and Brightening Facial Worth the Short Drive From Antioch</h2>
    <p>The Circadia Luxe Lift Facial is a professional, noninvasive treatment designed for guests seeking a firmer, brighter and more revitalized appearance without scheduling an invasive procedure.</p>
    <p>Matrix offers the protocol inside a quiet, family-owned boutique studio in Salem, Wisconsin, a short drive north of Antioch and just across the state line.</p>
    <p>Every appointment begins with a consultation about your skin, current products, sensitivities, recent treatments and cosmetic goals. Your provider evaluates hydration, texture, sensitivity and visible firmness concerns before deciding whether the full Luxe Lift protocol is appropriate or should be modified.</p>
  </section>

  <section>
    <h2>What Is the Circadia Luxe Lift Facial?</h2>
    <p>Luxe Lift is a professional Circadia facial protocol created to address visible signs of skin aging through a layered combination of cleansing, enzyme exfoliation, peptide-rich firming care, cooling hydration and protective finishing products.</p>
    <p>It is a cosmetic facial. It does not alter facial structure or produce the result of a medical lift.</p>
  </section>

  <section>
    <h2>What Happens During a Luxe Lift Facial?</h2>
    <ul>
      <li>Consultation and cosmetic skin assessment.</li>
      <li>Professional double cleanse.</li>
      <li>Raspberry Enzyme exfoliation.</li>
      <li>Firming Peptide Mask.</li>
      <li>Cooling and hydration support.</li>
      <li>Eye, moisture and daytime protection products selected for the service and skin needs.</li>
    </ul>
  </section>

  <section>
    <h2>What Is Luxe Lift Designed to Do?</h2>
    <ul>
      <li>Support a visibly firmer appearance.</li>
      <li>Refresh dull-looking skin and visible radiance.</li>
      <li>Support smoother-looking surface texture.</li>
      <li>Help the face look more awake and refreshed.</li>
      <li>Provide a professional event-preparation facial option.</li>
    </ul>
    <p>Luxe Lift is not a facelift, injectable, laser treatment or medical skin-tightening procedure. Individual results and duration vary.</p>
  </section>

  <section>
    <h2>Planning Luxe Lift Before a Wedding or Important Event</h2>
    <p>For a wedding, milestone birthday, professional photography, reunion or other major event, contact Matrix approximately 6–12 weeks in advance whenever possible so your provider can evaluate your skin, observe its response and develop a gradual plan rather than relying on an aggressive last-minute treatment.</p>
  </section>

  <section>
    <h2>Plan a Facial or Girls' Spa Day Near Antioch</h2>
    <p>Matrix can help Antioch-area guests coordinate an individual facial or a small boutique spa-day itinerary based on provider, room and service availability.</p>
    <p>Options may include a Girls' Glow Day, Bridal Spa Day, Mother–Daughter Facial Day, Birthday Beauty Day, Facial + Head Spa Day or a solo self-care appointment.</p>
  </section>

  <section>
    <h2>Professional Facial Care Just North of Antioch, Illinois</h2>
    <p>Matrix Massage &amp; Bodywork is located at 24804 75th St., Salem, WI 53168, just north of the Wisconsin–Illinois border.</p>
    <p>We welcome clients from Antioch, Lake Villa, Lindenhurst, Fox Lake, Spring Grove, Richmond, Twin Lakes, Trevor, Salem and nearby Northern Illinois and Southern Wisconsin communities.</p>
    <p><a href="https://www.google.com/maps/dir/?api=1&amp;origin=Antioch%2C%20IL&amp;destination=24804%2075th%20St%2C%20Salem%2C%20WI%2053168">Directions from Antioch to Matrix Massage &amp; Bodywork</a></p>
  </section>

  <section>
    <h2>Frequently Asked Questions About Luxe Lift Facials Near Antioch</h2>
    <h3>Is Matrix Massage &amp; Bodywork located in Antioch?</h3>
    <p>No. Matrix Massage &amp; Bodywork is physically located at 24804 75th St. in Salem, Wisconsin. The studio is a short drive north of Antioch and just across the Wisconsin border.</p>
    <h3>What is the Circadia Luxe Lift Facial?</h3>
    <p>The Circadia Luxe Lift Facial is a professional, noninvasive firming and brightening facial. The protocol combines cleansing, Raspberry Enzyme exfoliation, a Firming Peptide Mask, cooling hydration and protective finishing care to support a smoother, brighter and visibly firmer-looking complexion.</p>
    <h3>Is there downtime after the Luxe Lift Facial?</h3>
    <p>Luxe Lift is a noninvasive cosmetic facial with no expected procedural downtime for most appropriate candidates. Individual skin responses can vary.</p>
    <h3>Can I receive Luxe Lift before a wedding or major event?</h3>
    <p>It may be appropriate for event-preparation goals. For a major event, Matrix recommends beginning approximately 6–12 weeks ahead whenever possible.</p>
    <h3>Who performs facial services at Matrix?</h3>
    <p>Matrix facial services are performed by a licensed cosmetology professional within cosmetic skin-care scope.</p>
    <h3>How do I book a Luxe Lift Facial near Antioch?</h3>
    <p>Use the booking link on this page or text LUXE LIFT to Matrix Massage &amp; Bodywork at 262-939-9325.</p>
  </section>
</article>`;

$w.onReady(() => {
  $w('#matrixFacialLanding').seoMarkup = SEO_MARKUP;
});