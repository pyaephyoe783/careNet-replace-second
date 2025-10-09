import { MemberCampaignCardProps } from "@/app/dto/common";


const MemberCampaignCard: React.FC<MemberCampaignCardProps> = ({ campaign }) => {
  return (
    <div className="bg-gray-800 rounded-xl shadow-xl overflow-hidden transform transition duration-300 hover:shadow-2xl hover:scale-[1.01]">
      <img
        src={campaign.imageUrls?.[0] ?? "https://placehold.co/600x400/3e4c5b/ffffff?text=No+Image"}
        alt={campaign.title}
        className="w-full h-40 object-cover"
      />

      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-bold text-white leading-tight pr-4">{campaign.title}</h3>
          <span className="text-xs font-semibold px-3 py-1 rounded-full border bg-indigo-500/20 text-indigo-300 border-indigo-500">
            {campaign.status}
          </span>
        </div>

        <p className="text-gray-300 mb-2">{campaign.shortDescription}</p>

        <div className="grid grid-cols-2 gap-4 text-sm text-gray-300 border-t border-gray-700 pt-4">
          <div className="flex items-center gap-2 col-span-2">
            <span className="font-medium">Raised:</span>
            <span className="text-white font-semibold">{campaign.currentAmount}</span>
            <span className="text-gray-400">/ {campaign.goalAmount}</span>
          </div>
        </div>

        <div className="mt-6 flex justify-between gap-3">
          <button className="flex-1 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition duration-150 text-sm">
            Manage
          </button>
          <button className="flex-1 py-2 bg-gray-700 text-gray-300 font-medium rounded-lg hover:bg-gray-600 transition duration-150 text-sm">
            Details
          </button>
        </div>
      </div>
    </div>
  );
};