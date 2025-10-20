console.log('Creating promotional banner above header');

const header = document.querySelector('[data-w-id="c4435ded-2a26-1a3e-7513-bb6d56befd87"]');

if (header) {
  // Create banner element with specified styling
  const banner = (
    <div className="cf:bg-[#02083b] cf:text-white cf:text-center cf:py-4 cf:px-4 cf:font-semibold cf:w-full">
      14-Days Free Trial + 60-Days Money Back Guarantee — Get Started Free
    </div>
  );
  
  // Insert banner before header
  header.parentNode.insertBefore(banner, header);
  
  console.log('Banner inserted successfully');
  
  // Emit success event
  window.CFQ = window.CFQ || [];
  window.CFQ.push({ emit: 'variantRendered' });
} else {
  console.error('Header with target w-id not found');
}
