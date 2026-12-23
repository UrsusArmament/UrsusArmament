/* URSUS FOOTER — shared by every page. Place
   <script src="/ursusarmament/footer.js"></script>
   where the footer should appear. Needs chrome.css.
   Edit footer links/text HERE only.
   Floating Help widget: edit the URSUS_FLOW tree below. */
(function () {
  var html = `<footer>
  <style>.footer-tm{display:block;font-size:.7em}@media (min-width:901px){.footer-tm{text-align:right}}</style>
  <div class="footer-grid">
    <div class="footer-brand">
      <div class="nav-logo">URSUS <span style="color: var(--accent);">ARMAMENT</span><sup class="tm">™</sup></div>
      <p>Developing next-generation tactical gear for the American people. Designed, assembled, and tested with pride in the USA.</p>
    </div>
    <div class="footer-col">
      <h4>Products</h4>
      <ul>
        <li><a href="/ursusarmament/products/URSIX">URSIX</a></li>
        <li><a href="/ursusarmament/products/CALIDUS">CALIDUS</a></li>
        <li><a href="/ursusarmament/products">View All</a></li>
        <li><a href="/ursusarmament/customerreviews">Customer Reviews</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Company</h4>
      <ul>
        <li><a href="/ursusarmament/aboutus/">About Us</a></li>
        <li><a href="/ursusarmament/testingstandards/">Testing Standards</a></li>
        <li><a href="/ursusarmament/careers/">Careers</a></li>
        <li><a href="https://www.youtube.com/@UrsusWorks/" target="_blank" rel="noopener noreferrer">YouTube</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Support</h4>
      <ul>
        <li><a href="/ursusarmament/contact/">Contact</a></li>
        <li><a href="/ursusarmament/warranty/">Warranty</a></li>
        <li><a href="/ursusarmament/learnmore/">Learn More</a></li>
        <li><a href="/ursusarmament/partnernetwork/">Partner Network</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Government</h4>
      <ul>
        <li><a href="/ursusarmament/procurement/">Procurement</a></li>
        <li><a href="/ursusarmament/ITAR/">ITAR Compliance</a></li>
      </ul>
    </div>
  </div>
  <div class="footer-bottom">
    <div style="display:flex; align-items:center; gap:1.25rem;">
      <div class="footer-logo">URSUS <span>ARMAMENT</span><sup class="tm">™</sup></div>
      <img src="/ursusarmament/images/SDVOSB.png" alt="SBA Certified Service-Disabled Veteran-Owned Small Business" width="1210" height="1510" loading="lazy" style="display:block; width:100px; height:auto; flex:none;">
    </div>
    <div class="footer-legal">2026 Ursus Works<sup class="tm">™</sup>. All rights reserved. | <a href="/ursusarmament/aboutus/#privacy-security" style="color:inherit; text-decoration:underline;">Privacy Policy</a> | <a href="/ursusarmament/terms/" style="color:inherit; text-decoration:underline;">Terms</a><span class="footer-tm">The Ursus Works bear logo is a registered trademark, U.S. Reg. No. 8600954.</span></div>
  </div>
</footer>`;
  document.currentScript.insertAdjacentHTML('beforebegin', html);

  /* ---------- FLOATING HELP CHAT (menu tree) ----------
     r = what the agent says, t = what the visitor taps, o = next options.
     A node with no r gets the placeholder reply until its answer is written. */
  var CONTACT = 'You can reach a person through our <a href="/ursusarmament/contact/">Contact</a> page.';
  var PLACEHOLDER = 'We\'re still setting this section up. For now, please use our <a href="/ursusarmament/contact/">Contact</a> page.';
  function m(e) { return '<a href="mailto:' + e + '">' + e + '</a>'; }
  var NOT_SURE = { t: "I'm not sure or something else", r: CONTACT };

  var URSUS_FLOW = {
    r: 'Hello and welcome to Ursus Works, how can I assist you?',
    o: [
      { t: 'I have a question about your products', r: 'Happy to help. What would you like to know?', o: [
        { t: 'What products do you offer?',
          r: 'We design and assemble tactical gear in these categories: analog night vision, thermal optics, communications and modular mesh network systems, navigation, and accessories and components. Browse everything on our <a href="/ursusarmament/products">Products page</a>.<br><br>If an item is in stock, you can order it right away. Items you can\'t order yet are either out of stock or still in development.' },
        { t: 'I have a question about a specific product', r: 'Which product are you asking about?', o: [
          { t: 'Night vision', r: 'What would you like to know about URSIX?', o: [
            { t: 'What is URSIX?',
              r: `URSIX is our line of analog night vision, available with Gen 2+ or Gen 3 image intensifier tubes in either PVS-14 or MUM-14 housings. See the <a href="/ursusarmament/products/URSIX">URSIX product page</a> for current units.` },
            { t: 'Does every unit have its own specs and documentation?',
              r: `Yes. Image intensifier tubes are like snowflakes: no two are alike, so every unit is different. We sell each unit individually, with its exact specs listed.<br><br>Every unit ships with its own documentation, and we maintain lifetime digital documentation tied to its serial number. If you lose yours, or need to verify specs for resale, full access account holders can verify a unit's specs automatically through our system, with no wait time or approval.` },
            { t: 'Can I order URSIX?',
              r: `Units are available to order when marked in stock. URSIX units are ITAR controlled and require a full access account to purchase.` },
            { t: "What if you don't have the exact specs I want?",
              r: `We offer custom assembly to meet your exact requirements.` }
          ] },
          { t: 'Thermal optics', r: 'What would you like to know about CALIDUS?', o: [
            { t: 'What is CALIDUS?',
              r: `CALIDUS is a thermal monocular designed primarily for helmet mounting. It uses an uncooled LWIR microbolometer sensor and a high-contrast OLED eyepiece, and it mounts through an AN/PVS-14 J-arm assembly.` },
            { t: 'What are the CALIDUS specs?',
              r: `<ul><li><b>Sensor:</b> LWIR uncooled microbolometer, 640x512</li><li><b>Lens:</b> f/1.0 LWIR, 13mm</li><li><b>Digital zoom:</b> 1x, 2x, 3x, 4x, 8x</li><li><b>Detection range:</b> 1,100m to 1,200m</li><li><b>Recognition range:</b> 300m to 400m (human)</li><li><b>Mount:</b> AN/PVS-14 J-arm assembly, helmet compatible</li><li><b>Battery:</b> 1x 18350 Li-ion (unprotected), 3 to 5 hours</li></ul>` },
            { t: 'Where is CALIDUS made?',
              r: `CALIDUS is designed, assembled, and programmed in the United States. The housings are made in-house in the United States.` },
            { t: 'Is CALIDUS available to order?',
              r: `CALIDUS is not currently available to order. Design and prototyping are complete, and we are tooling our CNC machines to produce the housings before moving into full production. As of December 2026, we expect that to take 4 to 8 weeks.<br><br>CALIDUS is ITAR controlled and requires a full access account to purchase.` }
          ] },
          { t: 'Communications', r: 'What would you like to know about NEXIS?', o: [
            { t: 'What is NEXIS?',
              r: `NEXIS is a modular, self-healing mesh network that connects individuals, teams, and assets into a shared operational picture in infrastructure-limited environments. It supports real-time communication, positioning, and coordinated movement.` },
            { t: 'What devices are in the NEXIS line?',
              r: `<ul><li><b>NX-100:</b> dismounted mesh node for personnel and asset tracking, helmet-mountable</li><li><b>NX-200:</b> stationary relay node for persistent mesh coverage, with solar charging</li><li><b>NX-300:</b> rapid-deploy aerial relay (drone or balloon)</li><li><b>NX-400:</b> vehicle mesh node</li><li><b>NX-500:</b> RF to IP network bridge</li><li><b>NX-600:</b> command terminal with ATAK visualization and mesh management</li><li><b>NX-700:</b> individual terminal for field operators</li><li><b>NX-800:</b> provisioning system for loading firmware, encryption keys, and configurations</li></ul>` },
            { t: 'What are the NEXIS specs?',
              r: `<ul><li><b>Architecture:</b> encrypted, self-healing mesh</li><li><b>Encryption:</b> AES-256 end-to-end (target)</li><li><b>Frequency band:</b> UHF / ISM</li><li><b>Max nodes per network:</b> 72</li><li><b>Latency:</b> 100 to 300ms node-to-node</li><li><b>Range:</b> line of sight</li><li><b>Power:</b> DC battery, solar-assist, or AC grid</li></ul>These are preliminary design targets and may change. Final figures will be published at launch.` },
            { t: 'What software does NEXIS use?',
              r: `Current software compatibility and recommendations are Meshtastic and MeshCore. Our proprietary UWP is currently in development.` },
            { t: 'Is NEXIS available to order?',
              r: `Not yet. As of December 2026, NEXIS is in development. NX-100, NX-200, NX-500, NX-600, NX-700, and NX-800 are in limited field deployment, and NX-300 and NX-400 are in development. Pricing and availability are TBD.<br><br>Export control classification is pending, and certain configurations may require licensing. To be notified at launch, use the "Notify Me at Launch" button on the NEXIS page, found on our <a href="/ursusarmament/products">Products page</a>.` },
            { t: 'Does NEXIS work with other Ursus systems?',
              r: `NEXIS is a communications layer, not a weapon system. It's designed to integrate with ASI (Autonomous Systems Interface) modules and to coordinate with systems such as R.O.T.S. through the STRIX\u2122 Fire Control Layer. Those integrations are planned.` }
          ] },
          { t: 'Other Flagship Products', r: 'Which one?', o: [
            { t: 'Remotely Operated Turret System (R.O.T.S.)', r: 'What would you like to know about R.O.T.S.?', o: [
              { t: 'What is R.O.T.S.?',
                r: `R.O.T.S. is a portable, remotely operated turret system, designed to be carried and employed by an individual or a team. It will include an imaging module with day, night, thermal, and laser rangefinder (LRF) capability, preloaded ballistic profiles, and the ability to add custom profiles tuned to your needs.` },
              { t: 'Is R.O.T.S. available to order?',
                r: `R.O.T.S. is currently in prototyping and testing and is not available to order. We expect future availability for military and law enforcement customers, and we expect ITAR to apply. We hope to offer it to the American public as well, but that depends on legality, and many states may not allow its sale or ownership.` }
            ] },
            { t: 'Axion Capture Device', r: 'What would you like to know about the AXION\u2122?', o: [
              { t: 'What is the AXION\u2122?',
                r: `The AXION\u2122 is a rail-mounted firearm event recorder. It captures what a weapon does, including the seconds before and after every trigger pull, using a dual-channel acoustic and acceleration trigger, rolling pre/post capture, a tamper-evident event log, and all processing onboard. See the full details on the <a href="/ursusarmament/products/AXION">AXION\u2122 product page</a>.` },
              { t: 'What are its key features?',
                r: `<ul><li><b>Dual-channel trigger:</b> an event is logged only when both the acoustic signature and the acceleration pattern match, which avoids false triggers from handling noise, nearby fire, or non-firearm impacts.</li><li><b>Rolling pre/post capture:</b> a continuous buffer saves the seconds before an event along with the footage after it.</li><li><b>Onboard processing:</b> all event classification happens inside the unit, with no cloud or network dependency.</li><li><b>Rail mount:</b> clamps to a Picatinny / MIL-STD-1913 rail with no permanent modification, and installs and removes without tools.</li><li><b>Tamper-evident event log:</b> each event is time-stamped and stored with integrity metadata, designed to support chain-of-custody requirements for law enforcement use.</li><li><b>Passive operation:</b> there is no mode to activate or switch off.</li></ul>` },
              { t: 'Is the AXION\u2122 available to order?',
                r: `The AXION\u2122 is currently in development and is not available to order.` }
            ] },
            NOT_SURE
          ] },
          { t: 'Navigation', r: 'What would you like to know about our navigation products?', o: [
            { t: 'What navigation products do you offer?',
              r: `We carry the Cammenga Model 3H and Model 27 lensatic compasses.` },
            { t: "What's the difference between the Model 3H and the Model 27?",
              r: `The main difference is the illumination. The Model 3H uses tritium, and the Model 27 is phosphorescent. Tritium glows continuously on its own, while phosphorescent markings glow after being charged by light.` },
            { t: 'Are they available to order?',
              r: `Yes, when they're in stock. We don't make these compasses, so when an item is out of stock we order new supply. They are not ITAR controlled and don't require a full access account to purchase.` }
          ] },
          { t: 'Gear and apparel', r: 'What would you like to know about our gear and apparel?', o: [
            { t: 'What gear and apparel do you offer?',
              r: `We sell textile-based gear, including Combat Tops, bags, carriers, and Ursus-branded apparel. Browse everything on our <a href="/ursusarmament/products">Products page</a>.` },
            { t: 'Are they available to order?',
              r: `Yes, when they're in stock. These items are not ITAR controlled and don't require a full access account to purchase.` },
            { t: 'Can I return gear or apparel?',
              r: `Returns depend on the type of item.<br><br>For hygiene reasons, wearable items, including Combat Tops, are only eligible for return if they remain unopened, unused, and in their original packaging. Items that have been opened, worn, used, washed, or altered are not eligible for refunds or exchanges. This restriction does not affect warranty coverage for defective products.<br><br>Other gear, like bags and carriers, follows our standard return policy: unused products may be returned within 30 days of delivery for a refund, less a 10% restocking fee. Contact ${m('sales@ursusworks.com')} before returning any product to receive return instructions.` }
          ] },
          { t: 'Accessories and components', r: 'What would you like to know about our accessories and components?', o: [
            { t: 'What accessories and components do you offer?',
              r: `We sell components for mounting MUM-14 and PVS-14 style optics, including bridges, Rhino mounts, Picatinny interfaces, and more. Browse everything on our <a href="/ursusarmament/products">Products page</a>.` },
            { t: 'What options are available?',
              r: `Options vary by product. Some products are available only in aluminum, and some are also offered in plastic. Some come in multiple colorways. Each product page shows the options for material, mounting interface, and colorway.` },
            { t: 'Are they available to order?',
              r: `Yes, when they're in stock. If an item is out of stock, please check back later. These items are not ITAR controlled and don't require a full access account to purchase.` }
          ] },
          NOT_SURE
        ] },
        { t: 'When can I order, or how do I get notified at launch?',
          r: `Items marked in stock on our <a href="/ursusarmament/products">Products page</a> can be ordered right away. Some items may be available to reserve with an estimated lead time listed on the product page.<br><br>For products that aren't available yet, use the "Join the List" button on the Products page and we'll notify you when they launch.` }
      ] },
      { t: 'I have a question about orders or shipping', r: 'Happy to help. What would you like to know?', o: [
        { t: 'Do you ship internationally?',
          r: `To avoid potential ITAR compliance conflicts, Ursus Works currently serves customers within the United States only. We do not currently offer international sales or shipping.` },
        { t: 'Can I change or cancel my order after placing it?',
          r: `If your order has not yet shipped and you need to make a change or request a cancellation, please contact us as soon as possible at ${m('sales@ursusworks.com')}.<br><br>We are happy to work with customers to accommodate order changes, including product exchanges, additions, or other modifications, whenever possible.<br><br>Cancellations are free before payment is processed. After payment is processed, a 5% fee applies.` },
        { t: 'How can I track my order?',
          r: `You can track your order through your account profile, accessible from the top-right corner of our website.<br><br>If you checked out as a guest and do not have an account, select the Login button in the same location. You'll find an option to look up your order using your order number and the email address associated with the purchase.` },
        { t: 'How long does shipping take?',
          r: `In-stock items are typically shipped within 3–5 business days of purchase. Orders containing products reserved from a future production batch will have an estimated lead time listed on the product page and provided at the time of purchase.<br><br>Once an order has shipped, delivery times depend on the selected logistics carrier. While we provide tracking information, transit times and carrier delays are outside our direct control.` },
        { t: 'What shipping carriers do you use?',
          r: `Our preferred shipping carrier is USPS.` },
        { t: 'What should I do if my order arrives damaged or is missing items?',
          r: `If your order arrives damaged or contains missing items, please contact ${m('sales@ursusworks.com')} with your order number, a description of the issue, and photos documenting any damage or discrepancies. Our team will review the issue and work with you toward a resolution.` }
      ] },
      { t: 'I have a question about your warranty or return policy', r: 'Happy to help. Is your question about our warranty or our return policy?', o: [
        { t: 'I have a question about your warranty policy', r: 'What would you like to know about our warranty?', o: [
          { t: 'What does the warranty cover?',
            r: `All Ursus Armament™ products include a limited 2-year warranty covering defects in materials and workmanship under normal use and realistic field conditions. This includes failures caused by manufacturing or material defects, even when discovered during routine field use.<br><br>The warranty covers the original purchaser and begins on the date of delivery.` },
          { t: "What isn't covered under the warranty?",
            r: `The warranty does not cover normal wear and tear, cosmetic damage, or degradation resulting from regular use over time.<br><br>Coverage is also void in cases of misuse, abuse, intentional damage, or unauthorized modification. Opening, disassembling, or tampering with a product without prior authorization from Ursus Works may void the warranty.<br><br>Damage resulting from extreme or destructive events beyond reasonable field use is not covered.` },
          { t: 'How long does the warranty last?',
            r: `All Ursus Armament™ products carry a limited 2-year warranty beginning on the date of delivery to the original purchaser. Warranty coverage is non-transferable.` },
          { t: 'How do I submit a warranty claim?',
            r: `To submit a warranty claim, contact Ursus Works at ${m('warranty@ursusworks.com')} with a description of the issue, proof of purchase, and your product's serial number, if applicable.<br><br>Our team will review the claim and determine whether the issue qualifies for warranty coverage.` },
          { t: 'What happens if my product is no longer under warranty?',
            r: `Products outside the warranty period may still be eligible for repair or replacement services at the discretion of Ursus Works. These requests are evaluated on a case-by-case basis and are not guaranteed.<br><br>For assistance, contact ${m('warranty@ursusworks.com')} with your product details and a description of the issue.` }
        ] },
        { t: 'I have a question about your return policy', r: 'What would you like to know about returns?', o: [
          { t: 'What is your return policy?',
            r: `Unused products may be returned within 30 days of delivery for a refund, less a 10% restocking fee. Returned products must be in unused, original condition and include their original packaging.<br><br>Customers must contact ${m('sales@ursusworks.com')} before returning any product to receive return instructions.<br><br>Return shipping costs are the responsibility of the customer unless the product is defective or the wrong item was shipped.` },
          { t: 'Are apparel and wearable items eligible for returns?',
            r: `For hygiene reasons, wearable items, including Combat Tops, are only eligible for return if they remain unopened, unused, and in their original packaging.<br><br>Items that have been opened, worn, used, washed, or altered are not eligible for refunds or exchanges. This restriction does not affect warranty coverage for defective products.` },
          { t: 'How much does it cost to return a product?',
            r: `A 10% restocking fee is deducted from refunds for eligible returns. Customers are also responsible for return shipping costs unless the product is defective or the wrong item was shipped.<br><br>Original shipping charges are non-refundable.` },
          { t: 'When will I receive my refund?',
            r: `Once we receive and inspect your returned product, we will issue a refund to your original payment method, less any applicable restocking fee. Original shipping charges are non-refundable.<br><br>Processing times may vary depending on your payment provider.` },
          { t: 'What if my product arrives defective or I receive the wrong item?',
            r: `Products that arrive defective or fail due to defects in materials or workmanship are covered under our limited 2-year warranty and are not subject to the 10% restocking fee.<br><br>If you receive the wrong item, contact ${m('sales@ursusworks.com')} for assistance. Return shipping costs will be covered by Ursus Works when the return is due to an error on our part.` },
          { t: 'Can I cancel my order?',
            r: `Cancellation depends on your order status:<ul><li>Before payment is processed: no fee.</li><li>After payment is processed, before shipment: 5% fee.</li><li>After shipment: the order can't be canceled. Our return policy applies.</li></ul>Reserve orders that pass their estimated lead time without shipping can be canceled for a full refund with no fee.<br><br>To cancel, contact ${m('sales@ursusworks.com')}.` },
          { t: 'What happens if an order is approved by mistake or violates your policies?',
            r: `Ursus Works reserves the right to cancel orders that were mistakenly approved or accepted in violation of company policies, including ITAR compliance requirements.<br><br>Orders cancelled because of an approval error will receive a full refund with no cancellation fee. Orders involving suspected fraudulent activity or policy violations may be subject to a 5% cancellation and refund fee.` },
          { t: 'What happens if I dispute a charge or file a chargeback?',
            r: `If you file a chargeback:<ul><li><b>Before your order ships:</b> a 5% fee applies to recover our payment processing costs.</li><li><b>After your order ships:</b> we will dispute the chargeback with the payment processor using our transaction, order, and shipment records. Friendly fraud, meaning a chargeback on an order you received and aren't legitimately disputing, will not be tolerated, and we will pursue it to the fullest extent of the law.</li></ul>This does not limit your legal right to dispute unauthorized charges or legitimate billing errors.` }
        ] }
      ] },
      { t: "I have a question about where your gear is made and how it's tested", r: 'Happy to help. What would you like to know?', o: [
        { t: 'Where are Ursus Works products manufactured?',
          r: `Ursus Works prioritizes domestic manufacturing and sourcing whenever possible. Our production approach follows three priorities:<ol><li>In-house manufacturing and assembly.</li><li>Domestic sourcing from American manufacturers and suppliers.</li><li>International sourcing when necessary.</li></ol>Depending on the product, manufacturing may take place entirely in-house, through a combination of our own production and domestic suppliers, or include internationally sourced components. Manufacturing and sourcing details vary by product.<br><br>We actively pursue opportunities to bring additional manufacturing capabilities in-house, with the goal of expanding American manufacturing and bringing more production back to the United States.` },
        { t: 'Are your products tested before they are sold?',
          r: `Our product lines undergo a minimum of 500 hours of testing using selected applicable methods and procedures from MIL-STD-810 to evaluate performance and durability under demanding conditions.<br><br>In addition to product-line testing, every individual unit undergoes quality control inspection and testing before shipment to ensure it meets our requirements.` },
        { t: 'Do you conduct field testing?',
          r: `Yes. In addition to our internal testing, we provide loaner units to active-duty military personnel for evaluation in real-world field conditions. This allows us to gather practical feedback from individuals actively using equipment in operational environments and incorporate that feedback into product improvements and development.` },
        { t: 'Do you incorporate customer feedback into product development?',
          r: `Absolutely. Customer feedback and real-world experience play an important role in our product development process. We actively collect feedback from customers, field testers, and military personnel to identify shortcomings, refine designs, and improve product performance, functionality, and reliability.<br><br>Our goal is to continuously improve our products based on the experiences of the people who actually use them.` }
      ] },
      { t: 'I have a question about government or agency purchases', r: 'Happy to help. What would you like to know?', o: [
        { t: 'Do you accept purchase orders from government agencies and law enforcement organizations?',
          r: `Yes. Ursus Works accepts formal purchase orders from federal, state, and local government agencies, as well as law enforcement organizations. We welcome procurement inquiries and can work directly with purchasing departments and contracting officers to facilitate orders.` },
        { t: 'Do you offer government or agency pricing?',
          r: `Government and agency pricing may be available on a case-by-case basis, depending on the products, quantities, and procurement requirements. Contact us with your requirements for a quotation.` },
        { t: 'Can you provide formal quotes and product documentation?',
          r: `Yes. Ursus Works can provide formal quotations, product datasheets, technical specifications, warranty information, and other supporting documentation required for procurement. Contact us with your requirements and our team will assist with the necessary materials.` },
        { t: 'Are you registered with SAM.gov?',
          r: `Yes. Ursus Works has an active SAM.gov registration.<ul><li>UEI: FCXHLT2YVC63</li><li>CAGE Code: 27UZ6</li><li>Registration expires: November 14, 2027</li></ul>We also hold an Alaska business license (2245424) and SBA VetCert certifications as an SDVOSB and VOSB, valid through December 1, 2029.<br><br>For procurement inquiries, contact ${m('contact@ursusworks.com')}.` },
        { t: 'Can you fulfill large or bulk orders?',
          r: `Yes. Ursus Works accepts bulk and large-volume orders from government agencies, law enforcement organizations, and other institutional buyers. Availability, pricing, and fulfillment timelines depend on the products and quantities requested. Contact our procurement team to discuss your requirements and receive a quotation.` },
        { t: 'Can you accommodate special procurement or contract requirements?',
          r: `Yes. Ursus Works can work with government agencies and institutional buyers to accommodate specific procurement requirements, including documentation, invoicing, delivery schedules, and other contract-related conditions. Requirements are reviewed on a case-by-case basis. Contact our procurement team to discuss your needs.` }
      ] },
      { t: 'I have a question about Ursus Works', r: 'Happy to help. What would you like to know?', o: [
        { t: 'Tell me about Ursus Works.',
          r: `Ursus Works is an Alaska-founded, Service-Disabled Veteran-Owned business established in 2017. Our team combines military service members and experienced technology professionals, so we understand the equipment we build because we've used it and know its limits.<br><br>Our mission is to close capability gaps in existing products with better engineering and bring those improvements to the American people. We believe the people who use this equipment should help shape what comes next.` },
        { t: 'Where is Ursus Works based?',
          r: `Ursus Works was founded and is headquartered in Alaska, with an additional fulfillment location in Georgia. We serve customers throughout the United States.` },
        { t: 'Is Ursus Works veteran-owned?',
          r: `Yes. Ursus Works is a Service-Disabled Veteran-Owned Small Business (SDVOSB), proudly founded and operated by military veterans. We hold active SBA certifications as both a Service-Disabled Veteran-Owned Small Business (SDVOSB) and a Veteran-Owned Small Business (VOSB).` },
        { t: 'Does Ursus Works work with government and law enforcement agencies?',
          r: `Yes. Ursus Works welcomes procurement opportunities from federal, state, and local government agencies, as well as law enforcement organizations. We maintain an active SAM.gov registration, UEI, CAGE code, and SBA certifications as both an SDVOSB and VOSB. We are equipped to work with government and institutional buyers on procurement opportunities and contract requirements.` }
      ] },
      { t: "I'm interested in working with you", r: 'Great to hear. What are you interested in?', o: [
        { t: 'How can I apply for a position at Ursus Works?',
          r: `We list our current employment opportunities on our Careers page. You can review available positions and find application information here:<br><a href="/ursusarmament/careers/">ursusworks.com/ursusarmament/careers</a>` },
        { t: 'Are you interested in partnerships or collaborating with other businesses?',
          r: `Yes. Ursus Works is open to exploring partnerships and collaboration opportunities with other businesses, manufacturers, suppliers, and industry professionals. If you're interested in working together, please contact us at ${m('dealers@ursusworks.com')} with some information about your business and proposed collaboration.` }
      ] },
      { t: 'How do I contact you or speak with a human?',
        r: `We're sorry we couldn't answer your question here. If you need further assistance or would like to speak with someone directly, please contact us at ${m('contact@ursusworks.com')}. Our team will get back to you as soon as possible.` }
    ]
  };

  var css = `
  #ua-chat-btn,#ua-chat{--ua-o:#C8922A;--ua-o-text:#C8922A}
  #ua-chat.ua-light{--ua-o-text:#7A520A}
  #ua-chat-btn{position:fixed;right:1.5rem;bottom:1.5rem;z-index:9998;display:flex;align-items:center;gap:.55rem;
    background:var(--ua-o);color:#0a0a0a;border:1px solid #0a0a0a;border-radius:999px;
    padding:.4rem .9rem .4rem .4rem;font:700 .8rem/1 inherit;letter-spacing:.14em;text-transform:uppercase;cursor:pointer;
    box-shadow:0 0 0 1px rgba(255,255,255,.25),0 4px 18px rgba(0,0,0,.45)}
  #ua-chat-btn:hover{filter:brightness(1.08)}
  #ua-chat-btn .ua-q-ic{width:28px;height:28px;border-radius:50%;background:#0a0a0a;color:var(--ua-o);
    display:flex;align-items:center;justify-content:center;font-size:1rem;font-weight:700;letter-spacing:0}
  #ua-chat{position:fixed;right:1.5rem;bottom:5rem;z-index:9999;width:min(425px,calc(100vw - 2rem));
    height:min(728px,calc(100vh - 7rem));height:min(728px,calc(100dvh - 7rem));display:none;flex-direction:column;
    background:#111;color:#ddd;border:1px solid #2a2a2a;border-radius:10px;overflow:hidden;
    box-shadow:0 10px 36px rgba(0,0,0,.7);font-size:.9rem}
  #ua-chat.open{display:flex}
  #ua-chat-head{display:flex;justify-content:space-between;align-items:center;padding:.75rem 1rem;
    background:#0a0a0a;border-bottom:1px solid #2a2a2a;font-weight:600;letter-spacing:.06em;text-transform:uppercase;font-size:.8rem}
  #ua-chat-head span{color:var(--ua-o-text)}
  #ua-chat-head .ua-sub{font-size:.7rem;font-weight:400;letter-spacing:.02em;text-transform:none;color:#999;margin-top:.15rem}
  #ua-chat.ua-light #ua-chat-head .ua-sub{color:#555}
  #ua-chat-head sup{font-size:.6em;text-transform:none;margin-left:1px;vertical-align:super;line-height:0}
  #ua-chat-ctl{display:flex;align-items:center;gap:.35rem}
  #ua-chat-min,#ua-chat-x{background:none;border:0;color:#aaa;font-size:1.3rem;line-height:1;cursor:pointer;padding:0 .25rem}
  #ua-chat-min:hover,#ua-chat-x:hover{color:#fff}
  #ua-chat{overscroll-behavior:contain}
  #ua-chat-body{overscroll-behavior:contain;padding:1rem;overflow-y:auto;flex:1 1 auto;min-height:140px;display:flex;flex-direction:column;gap:.6rem}
  #ua-chat .ua-bubble{font-size:.9rem}
  #ua-chat .ua-bubble ul,#ua-chat .ua-bubble ol{margin:.4rem 0 .4rem 1.1rem;padding:0;font-size:inherit;line-height:inherit;font-family:inherit;color:inherit}
  #ua-chat .ua-bubble ul{list-style:disc outside}
  #ua-chat .ua-bubble ol{list-style:decimal outside}
  #ua-chat .ua-bubble li{display:list-item;margin:.15rem 0;padding:0;font-size:inherit;line-height:1.45;font-weight:inherit;font-family:inherit;color:inherit;letter-spacing:inherit;text-transform:none}
  #ua-chat .ua-bubble b{font-size:inherit;font-weight:600;font-family:inherit;color:inherit}
  .ua-hint{font-size:.78rem;color:#888;margin:0 0 .1rem}
  .ua-msg-me{align-self:flex-end;max-width:85%;background:var(--ua-o);color:#0a0a0a;border-radius:12px 12px 2px 12px;
    padding:.55rem .8rem;line-height:1.4;font-weight:500}
  .ua-bubble{align-self:flex-start;max-width:92%}
  .ua-typing{display:inline-flex;gap:4px;align-items:center;padding:.8rem .9rem}
  .ua-typing i{width:6px;height:6px;border-radius:50%;background:#888;animation:uaDot 1s infinite ease-in-out}
  .ua-typing i:nth-child(2){animation-delay:.15s}
  .ua-typing i:nth-child(3){animation-delay:.3s}
  @keyframes uaDot{0%,60%,100%{opacity:.25;transform:translateY(0)}30%{opacity:1;transform:translateY(-3px)}}
  @media (prefers-reduced-motion:reduce){.ua-typing i{animation:none;opacity:.6}}
  .ua-q{text-align:left;background:#1a1a1a;color:#ddd;border:1px solid #2f2f2f;border-radius:6px;
    padding:.6rem .75rem;font:inherit;cursor:pointer}
  .ua-q:hover{border-color:var(--ua-o);color:#fff}
  .ua-bubble{background:#1a1a1a;border-left:3px solid var(--ua-o);border-radius:4px;padding:.65rem .8rem;line-height:1.45}
  .ua-bubble.me{border-left-color:#555;color:#aaa}
  #ua-chat a{color:var(--ua-o-text);text-decoration:underline}
  .ua-back{align-self:flex-start;background:none;border:0;color:var(--ua-o-text);cursor:pointer;font:inherit;padding:.25rem 0}
  #ua-chat.ua-light{background:#fff;color:#1a1a1a;border-color:#cfcfcf;box-shadow:0 10px 36px rgba(0,0,0,.25)}
  #ua-chat.ua-light #ua-chat-head{background:#f0f0f0;border-bottom-color:#d6d6d6;color:#111}
  #ua-chat.ua-light #ua-chat-min,#ua-chat.ua-light #ua-chat-x{color:#555}
  #ua-chat.ua-light #ua-chat-min:hover,#ua-chat.ua-light #ua-chat-x:hover{color:#000}
  #ua-chat.ua-light .ua-q{background:#f4f4f4;color:#1a1a1a;border-color:#d0d0d0}
  #ua-chat.ua-light .ua-q:hover{border-color:var(--ua-o);color:#000;background:#fff}
  #ua-chat.ua-light .ua-bubble{background:#f4f4f4}
  #ua-chat.ua-light .ua-hint{color:#666}
  #ua-chat.ua-light .ua-typing i{background:#777}
  #ua-chat.ua-light .ua-bubble.me{border-left-color:#aaa;color:#555}
  #ua-chat .ua-optset{align-self:flex-end;display:flex;flex-direction:column;align-items:flex-end;gap:.4rem;max-width:92%}
  #ua-chat .ua-optset .ua-q{text-align:right;background:transparent;color:var(--ua-o-text);border:1px solid var(--ua-o);
    border-radius:12px 12px 2px 12px;padding:.5rem .8rem;font-size:.85rem;line-height:1.35}
  #ua-chat .ua-optset .ua-q:hover{background:var(--ua-o);color:#0a0a0a;border-color:var(--ua-o)}
  #ua-chat .ua-optset .ua-nav{border-style:dashed}
  #ua-chat.ua-light .ua-optset .ua-q{color:#000;border-color:#000}
  #ua-chat.ua-light .ua-optset .ua-q:hover{background:#000;color:#fff;border-color:#000}
  #ua-chat.ua-light .ua-msg-me{background:#000;color:#fff}
  @media print{#ua-chat-btn,#ua-chat{display:none!important}}`;
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  var btn = document.createElement('button');
  btn.id = 'ua-chat-btn';
  btn.type = 'button';
  btn.setAttribute('aria-label', 'Open help');
  btn.setAttribute('aria-expanded', 'false');
  btn.innerHTML = '<span class="ua-q-ic" aria-hidden="true">?</span>Help';

  var box = document.createElement('div');
  box.id = 'ua-chat';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-label', 'Ursus Armament help');
  box.innerHTML = '<div id="ua-chat-head"><div>URSUS <span>ARMAMENT</span><sup class="tm">™</sup><div class="ua-sub">Automated Response, no AI</div></div><div id="ua-chat-ctl"><button id="ua-chat-min" type="button" aria-label="Minimize help" title="Minimize">&minus;</button><button id="ua-chat-x" type="button" aria-label="Close and reset help" title="Close and reset">&times;</button></div></div><div id="ua-chat-body" aria-live="polite"></div>';

  document.body.appendChild(box);
  document.body.appendChild(btn);

  /* follow the site's light/dark mode by reading the page background */
  function lum(c) {
    var m = c.match(/[\d.]+/g);
    if (!m || (m.length > 3 && +m[3] === 0)) return null;
    return (0.299 * m[0] + 0.587 * m[1] + 0.114 * m[2]) / 255;
  }
  function detect() {
    var t = document.documentElement.getAttribute('data-theme');
    var light;
    if (t === 'light') light = true;
    else if (t === 'dark') light = false;
    else {
      var l = lum(getComputedStyle(document.body).backgroundColor);
      if (l === null) l = lum(getComputedStyle(document.documentElement).backgroundColor);
      light = l !== null && l > 0.5;
    }
    box.classList.toggle('ua-light', light);
    btn.classList.toggle('ua-light', light);
  }
  detect();
  var mo = new MutationObserver(function () { detect(); setTimeout(detect, 400); });
  mo.observe(document.documentElement, { attributes: true });
  mo.observe(document.body, { attributes: true });
  if (window.matchMedia) {
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    if (mq.addEventListener) mq.addEventListener('change', function () { setTimeout(detect, 100); });
  }

  var body = box.querySelector('#ua-chat-body');
  var cur = URSUS_FLOW;
  var stack = [];
  var curSet = null;
  var started = false;
  var busy = false;
  var gen = 0;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function toBottom() { body.scrollTop = body.scrollHeight; }

  function addMsg(cls, content, isHtml) {
    var d = document.createElement('div');
    d.className = cls;
    if (isHtml) d.innerHTML = content; else d.textContent = content;
    body.appendChild(d);
    toBottom();
    return d;
  }

  function optBtn(set, label, cls, fn) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'ua-q' + (cls ? ' ' + cls : '');
    b.textContent = label;
    b.addEventListener('click', fn);
    set.appendChild(b);
  }

  function renderOpts() {
    var set = document.createElement('div');
    set.className = 'ua-optset';
    var items = (cur.o || []).map(function (n) {
      return { label: n.t, cls: '', fn: function () { pick(n); } };
    });
    if (stack.length) items.push({ label: '\u2190 Back', cls: 'ua-nav', fn: goBack });
    if (stack.length > 1) items.push({ label: 'Main menu', cls: 'ua-nav', fn: goMain });
    var shown = 4;
    function fill() {
      set.innerHTML = '';
      items.slice(0, shown).forEach(function (it) { optBtn(set, it.label, it.cls, it.fn); });
      if (shown < items.length) {
        optBtn(set, 'More options...', 'ua-nav', function () { shown += 4; fill(); toBottom(); });
      }
    }
    fill();
    body.appendChild(set);
    curSet = set;
    toBottom();
  }

  function takeTurn(label) {
    if (curSet) { curSet.remove(); curSet = null; }
    addMsg('ua-msg-me', label, false);
  }

  function reply(html, after) {
    var g = gen;
    var typing = addMsg('ua-bubble ua-typing', '<i></i><i></i><i></i>', true);
    setTimeout(function () {
      if (g !== gen) return;
      typing.remove();
      addMsg('ua-bubble', html, true);
      if (after) after();
      busy = false;
    }, reduce ? 0 : 600);
  }

  function pick(n) {
    if (busy) return;
    busy = true;
    takeTurn(n.t);
    reply(n.r || PLACEHOLDER, function () {
      if (n.o) { stack.push(cur); cur = n; }
      renderOpts();
    });
  }

  function goBack() {
    if (busy) return;
    busy = true;
    takeTurn('Back');
    reply('Sure. What would you like to know?', function () {
      cur = stack.pop();
      renderOpts();
    });
  }

  function goMain() {
    if (busy) return;
    busy = true;
    takeTurn('Main menu');
    reply('Sure. How else can I help?', function () {
      stack = [];
      cur = URSUS_FLOW;
      renderOpts();
    });
  }

  function start() {
    body.innerHTML = '';
    stack = [];
    cur = URSUS_FLOW;
    curSet = null;
    addMsg('ua-bubble', URSUS_FLOW.r, true);
    renderOpts();
  }

  function toggle(open) {
    var o = (typeof open === 'boolean') ? open : !box.classList.contains('open');
    box.classList.toggle('open', o);
    btn.setAttribute('aria-expanded', o ? 'true' : 'false');
    if (o) {
      detect();
      if (!started) { start(); started = true; }
      toBottom();
    }
  }

  function resetChat() {
    gen++;
    busy = false;
    started = false;
    curSet = null;
    stack = [];
    cur = URSUS_FLOW;
    body.innerHTML = '';
    toggle(false);
  }

  /* keep the mouse wheel inside the chat: never scroll the page behind it */
  box.addEventListener('wheel', function (e) {
    var el = body;
    var inBody = el.contains(e.target);
    var canScroll = el.scrollHeight > el.clientHeight + 1;
    var atTop = el.scrollTop <= 0;
    var atEnd = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
    if (!inBody || !canScroll || (e.deltaY < 0 && atTop) || (e.deltaY > 0 && atEnd)) {
      e.preventDefault();
    }
  }, { passive: false });

  btn.addEventListener('click', function () { toggle(); });
  box.querySelector('#ua-chat-min').addEventListener('click', function () { toggle(false); btn.focus(); });
  box.querySelector('#ua-chat-x').addEventListener('click', function () { resetChat(); btn.focus(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && box.classList.contains('open')) { toggle(false); btn.focus(); }
  });
})();
