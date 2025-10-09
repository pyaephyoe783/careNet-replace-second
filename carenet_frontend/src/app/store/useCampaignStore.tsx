import { getAllCategories } from '../client/admin/admin';

import { CategoryResult } from '../dto/common';
import React, { useCallback, useEffect, useState } from 'react'

const useCampaignStore = () => {

     const [allCategory, setAllCategory] = useState<CategoryResult[]>([]);
     const [error, setError] = useState<string | null>(null);


     const fetchAllCategory = useCallback(async () => {
         try {
           const result = await getAllCategories();
           setAllCategory(result ?? []);
         } catch (e) {
           console.error(e);
           setError("Failed to load regions.");
         }
       }, []);
     
       useEffect(() => {
         fetchAllCategory();
       }, [fetchAllCategory]);


  return (
    <div>useCampaignStore</div>
  )
}

export default useCampaignStore