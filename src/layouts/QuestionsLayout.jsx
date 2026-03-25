import React from "react";
import { Outlet } from "react-router-dom";
import { DashboardChrome } from "./DashboardLayout";

/**
 * /questions uses dashboard chrome for everyone; Sidebar shows learner vs provider links.
 */
const QuestionsLayout = () => (
  <DashboardChrome>
    <Outlet />
  </DashboardChrome>
);

export default QuestionsLayout;
