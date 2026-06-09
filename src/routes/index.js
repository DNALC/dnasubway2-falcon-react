import React from "react";
import App from "App";
import paths, { rootPaths } from "./paths";
import { Navigate, createBrowserRouter } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import ErrorLayout from "../layouts/ErrorLayout";

import { Starter } from "components/pages/BlueLine/Starter";

import Profile from "components/pages/user/profile/Profile";

import Settings from "components/pages/user/settings/Settings";

import Error404 from "components/errors/Error404";
import Error500 from "components/errors/Error500";

import ProjectIntro from "components/pages/BlueLine/components/ProjectIntro";
import UserDashboard from "components/pages/user-dashboard/UserDashboard";

import SignIn from "components/pages/SignIn";
import { CreateSequencesMain } from "components/pages/sequences/CreateSequences/CreateSequencesMain";
import { SequencesMain } from "components/pages/sequences/SequencesMain";
import { ViewSequencesMain } from "components/pages/sequences/ViewSequencesMain";
import CreateAccount from "components/pages/create-account/CreateAccount";
import { ProjectsMain } from "components/pages/user-dashboard/projects-page/ProjectsMain";
import { UserDashDefault } from "components/pages/user-dashboard/UserDashDefault";
import { Landing } from "components/pages/landing/Landing";
import { CreateMain } from "components/pages/create-project/CreateMain";
import VerifyEmail from "components/pages/verification/VerifyEmail";
import VerifyCompleted from "components/pages/verification/VerifyCompleted";
import ForgotPassword from "components/pages/ForgotPassword";
import ResetPassword from "components/pages/ResetPassword";
import Feedback from "components/pages/Feedback";
import SettingsMain from "components/pages/settings/SettingsMain";
import LatestTapisJobs from "components/pages/admin/LatestTapisJobs";
import GenbankPage from "components/pages/user-dashboard/Genbank/GenbankPage";
import CreateGreen from "components/pages/create-project/CreateGreen";
import HelpMain from "components/pages/help-page/HelpMain";

const routes = [
  {
    element: <App />,
    children: [
      {
        path: rootPaths.landingRoot,
        element: <Landing />,
      },

      {
        path: "/",
        element: <MainLayout />,
        children: [
          {
            index: true,
            element: <Landing />,
          },
          {
            path: rootPaths.createAccountRoot,
            children: [
              {
                index: true,
                element: <CreateAccount />,
              },
              {
                path: paths.verifyEmail,
                element: <VerifyEmail />,
              },
              {
                path: paths.verifyCompleted,
                element: <VerifyCompleted />,
              },
            ],
          },
          {
            path: paths.signIn,
            element: <SignIn />,
          },
          {
            path: paths.forgot,
            element: <ForgotPassword />,
          },
          {
            path: paths.feedback,
            element: <Feedback />,
          },
          {
            path: paths.settings,
            element: <SettingsMain />,
          },
          {
            path: paths.latestJobs,
            element: <LatestTapisJobs />,
          },
          {
            path: paths.help,
            element: <HelpMain />,
          },
          {
            path: paths.genbank(":id"),
            element: <GenbankPage />,
          },
          {
            path: paths.reset(":token"),
            element: <ResetPassword />,
          },

          {
            path: rootPaths.createRoot,
            element: <CreateMain />,

            children: [
              {
                path: paths.createBlue,
                element: <ProjectIntro type="blue" />,
              },
              {
                path: paths.createPurple,
                element: <ProjectIntro type="purple" />,
              },
              {
                path: paths.createOrange,
                element: <ProjectIntro type="orange" />,
              },
              {
                path: paths.createGreen,
                element: <CreateGreen />,
              },
            ],
          },
          {
            path: rootPaths.dashboardRoot,
            element: <UserDashboard />,

            children: [
              {
                index: true,
                element: <UserDashDefault />,
              },
              {
                path: paths.projects,
                element: <ProjectsMain />,
              },
            ],
          },
          {
            path: rootPaths.sequencesRoot,
            element: <SequencesMain />,
            children: [
              {
                path: paths.createSequence,
                element: <CreateSequencesMain />,
              },
              {
                path: paths.viewSequence,
                element: <ViewSequencesMain />,
              },
            ],
          },
          {
            path: rootPaths.errorsRoot,
            element: <ErrorLayout />,
            children: [
              {
                path: paths.error404,
                element: <Error404 />,
              },
              {
                path: paths.error500,
                element: <Error500 />,
              },
            ],
          },

          {
            path: rootPaths.pagesRoot,
            children: [
              {
                path: paths.starter,
                element: <Starter />,
              },
            ],
          },
          {
            path: rootPaths.pagesRoot,
            children: [
              {
                path: paths.intro,
                element: <ProjectIntro></ProjectIntro>,
              },
            ],
          },
          {
            path: rootPaths.pagesRoot,
            children: [
              {
                path: paths.userDash,
                element: <UserDashboard></UserDashboard>,
              },
            ],
          },

          {
            path: rootPaths.userRoot,
            children: [
              {
                path: paths.userProfile,
                element: <Profile />,
              },
              {
                path: paths.userSettings,
                element: <Settings />,
              },
            ],
          },
        ],
      },
      {
        path: "*",
        element: <Navigate to={paths.error404} replace />,
      },
    ],
  },
];

export const router = createBrowserRouter(routes, {
  basename: process.env.PUBLIC_URL,
});

export default routes;
