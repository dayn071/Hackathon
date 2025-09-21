import { useAppContext } from '../context/AppContext'
import CampaignCard from './CampaignCard'

const BestSeller = () => {
  const {campaigns} = useAppContext()
  return (
    <div className='mt-16'>
        <p className='text-2xl md:text-3xl font-medium'>Most Needed Aid</p>
        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-6 lg:grid-cols-6 mt-6'>
                 {campaigns.filter((campaign) => campaign.inStock).slice(0,5).map((campaign,index) => (
              <CampaignCard key={index} campaign ={campaign} />
))}
        </div>
    </div>
  )
}

export default BestSeller