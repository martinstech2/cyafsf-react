import { useEffect } from 'react';
import DonationCollectionHero from '../components/donationCollection/DonationCollectionHero.jsx';
import DonationCollectionProgram from '../components/donationCollection/DonationCollectionProgram.jsx';
import DonationCollectionGive from '../components/donationCollection/DonationCollectionGive.jsx';
import DonationCollectionTeam from '../components/donationCollection/DonationCollectionTeam.jsx';
import DonationCollectionJourney from '../components/donationCollection/DonationCollectionJourney.jsx';
import DonationPickupRequest from '../components/donationCollection/DonationPickupRequest.jsx';

export default function DonationCollection() {
  useEffect(() => {
    document.title = 'Donation Collection & Community Delivery | CYAFSF';
  }, []);

  return (
    <>
      <DonationCollectionHero />
      <DonationCollectionProgram />
      <DonationCollectionGive />
      <DonationCollectionTeam />
      <DonationCollectionJourney />
      <DonationPickupRequest />
    </>
  );
}
