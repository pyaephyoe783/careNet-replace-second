'use client'
import { useEffect, useState } from "react"
import { getAllRegionsWithAdmin } from "@/app/client/admin/admin"
import { RegionDto } from "@/app/dto/common"

export default function Branch() {
  const [regions, setRegions] = useState<RegionDto[]>([])

  const fetchRegions = async () => {
    try {
      const response = await getAllRegionsWithAdmin()
      console.log(response)
      setRegions(response)
    } catch (error) {
      console.error("Failed to fetch regions:", error)
    }
  }

  // ✅ Call fetchRegions correctly
  useEffect(() => {
    fetchRegions()
  }, [])
  

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Region List</h2>
      {regions.length === 0 ? (
        <p>No regions found.</p>
      ) : (
        <table className="min-w-full border border-gray-300 rounded-lg">
          <thead className="bg-gray-100">
            <tr>
              <th className="border px-4 py-2 text-left">ID</th>
              <th className="border px-4 py-2 text-left">Name</th>
              <th className="border px-4 py-2 text-left">Branch Admin Email</th>
              <th className="border px-4 py-2 text-left">Branch Admin Name</th>
            </tr>
          </thead>
          <tbody>
            {regions.map((region) => (
              <tr key={region.id} className="hover:bg-gray-50">
                <td className="border px-4 py-2">{region.id}</td>
                <td className="border px-4 py-2">{region.name}</td>
                <td className="border px-4 py-2">{region.branchAdminEmail}</td>
                <td className="border px-4 py-2">{region.branchAdminName}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
