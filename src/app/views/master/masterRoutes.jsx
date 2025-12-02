import { lazy } from "react";
import Loadable from "app/components/Loadable";

// routes for Common
const Branch = Loadable(lazy(() => import("./common/branch/Appbranch")));
const Customer = Loadable(lazy(() => import("./common/customer/Appcustomer")));
const Consigne = Loadable(lazy(() => import("./common/station/Appstation")));
const Tank = Loadable(lazy(() => import("./common/Tank/Apptank")));
const InsuranceCompany = Loadable(lazy(() => import("./common/Insurance-Company/Appinsurance-Company")));
const Bunk = Loadable(lazy(() => import("./common/bunk/Appbunk")));
const Supplier = Loadable(lazy(() => import("./common/supplier/Appsupplier")));

const masterRoutes = [
  { path: "/master/branch", element: <Branch /> },
  { path: "/master/customer", element: <Customer /> },
  { path: "/master/station", element: <Consigne /> },
  { path: "/master/tank", element: <Tank /> },
  { path: "/master/insurance-company", element: <InsuranceCompany /> },
  { path: "/master/bunk", element: <Bunk /> },
  { path: "/master/supplier", element: <Supplier /> },
];

export default masterRoutes;
