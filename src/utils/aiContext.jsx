import { createContext, useContext } from 'react';

const AIContext = createContext({
  theme: 'light',
  toggleTheme: () => {},
});

export function AiProvider({ value, children }) {
  return <AIContext.Provider value={value}>{children}</AIContext.Provider>;
}

export function useAiContext() {
  return useContext(AIContext);
}

export function generateAIContext(data) {

  if (!data || !data.length) {
    return "No dashboard data available";
  }

  const summary = {
    totalProperties: data.length,
    approved: 0,
    rejected: 0,
    pending: 0,
    totalCollection: 0,
    cities: {}
  };

  data.forEach(property => {

    const city = property.tenant;
    const status = property.status;

    if(status==="Approved") summary.approved++;
    if(status==="Rejected") summary.rejected++;
    if(status==="Pending") summary.pending++;

    summary.totalCollection +=
      Number(property.collection_inr || 0);

    if(!summary.cities[city]){

      summary.cities[city]={
        total:0,
        approved:0,
        rejected:0,
        pending:0,
        collection:0,
        avgTax:0,
        totalTax:0
      };
    }

    const c=summary.cities[city];

    c.total++;

    c.collection +=
      Number(property.collection_inr ||0);

    c.totalTax +=
      Number(property.annual_tax_inr ||0);

    if(status==="Approved") c.approved++;
    if(status==="Rejected") c.rejected++;
    if(status==="Pending") c.pending++;
  });

  Object.keys(summary.cities).forEach(city=>{

      const c=summary.cities[city];

      c.avgTax=
      (c.totalTax/c.total)
      .toFixed(2);

  });

  const topCollectionCity=
    Object.entries(summary.cities)
    .sort(
      (a,b)=>
      b[1].collection-a[1].collection
    )[0];

  const topRejectedCity=
    Object.entries(summary.cities)
    .sort(
      (a,b)=>
      b[1].rejected-a[1].rejected
    )[0];

 return `
PROPERTY TAX DASHBOARD SUMMARY

Total Properties:
${summary.totalProperties}

Approved:
${summary.approved}

Rejected:
${summary.rejected}

Pending:
${summary.pending}

Total Collection:
₹${summary.totalCollection.toFixed(2)}

Highest Collection City:
${topCollectionCity[0]}
₹${topCollectionCity[1].collection.toFixed(2)}

Highest Rejection City:
${topRejectedCity[0]}
(${topRejectedCity[1].rejected})

City Data:
${JSON.stringify(summary.cities,null,2)}

Use ONLY this data.
Do NOT guess.
If answer unavailable say:
"Not found in dashboard data"
`;
}