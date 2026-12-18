import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { Toaster } from "sonner";
import { TooltipProvider } from "./components/ui/tooltip";
import { ThemeProvider } from "./components/theme-provider";
import ScrollToTop from "./components/scroll-top";

import VerifyPage from "./pages/auth/VerifyPage";
import ForgotPasswordPage from "./pages/auth/ForgotPasswordPage";
import ResetPassword from "./pages/auth/ResetPassword";

import ProtectedRoutes from "./routes/ProtectedRoutes";
import RoleRoute from "./routes/RoleRoute";
import { PERMISSIONS, ROLES } from "./constants/role-permissions";
import AppLayout from "./layout/AppLayout";
import Dashboard from "./pages/app/dashboard/Dashboard";
import JobsPage from "./pages/app/jobs/JobsPage";
import JobDetails from "./pages/app/jobs/JobDetails";
import CreateJob from "./pages/app/jobs/CreateJob";
import JobApplications from "./pages/app/applications/JobApplications";
import ClientsPage from "./pages/app/clients/ClientsPage";
import ClientDetails from "./pages/app/clients/components/ClientDetails";
import TasksPage from "./pages/app/tasks/TasksPage";
import AccountProfile from "./pages/app/profile/AccountProfile";
import CreateProfile from "./pages/app/profile/components/CreateProfile";
import SubscriptionPage from "./pages/app/subscriptions/SubscriptionPage";
import SettingsPage from "./pages/app/settings/SettingsPage";
import JobseekersPage from "./pages/app/jobseekers/JobseekersPage";
import ApplicantsPage from "./pages/app/applicants/ApplicantsPage";
import PotentialCandidates from "./pages/app/jobs/actions/PotentialCandidates";
import StaffPage from "./pages/app/staff/StaffPage";

import AdminLayout from "./layout/AdminLayout";
import AdminDashboard from "./pages/admin/dashboard/AdminDashboard";
import AdminEmployersPage from "./pages/admin/employers/AdminEmployersPage";
import AdminRecruitersPage from "./pages/admin/recruiters/AdminRecruitersPage";
import AdminJobseekersPage from "./pages/admin/jobseekers/AdminJobseekersPage";
import AdminFreelancersPage from "./pages/admin/freelancers/AdminFreelancersPage";
import AdminApplicantsPage from "./pages/admin/applicants/AdminApplicantsPage";
import AdminJobsPage from "./pages/admin/jobs/AdminJobsPage";
import AdminArticlesPage from "./pages/admin/articles/AdminArticlesPage";
import CreateArticle from "./pages/admin/articles/CreateArticle";
import UpdateArticle from "./pages/admin/articles/UpdateArticle";
import AdminSubscriptionsPage from "./pages/admin/subscriptions/AdminSubscriptionsPage";
import AdminSettingsPage from "./pages/admin/settings/AdminSettingsPage";
import AdminReportsPage from "./pages/admin/reports/AdminReportsPage";
import Countries from "./pages/admin/universals/countries/Countries";
import Regions from "./pages/admin/universals/regions/Regions";
import Industries from "./pages/admin/universals/industries/Industries";
import Languages from "./pages/admin/universals/languages/Languages";
import LanguageRead from "./pages/admin/universals/language-reads/LanguageRead";
import LanguageSpeak from "./pages/admin/universals/language-speaks/LanguageSpeak";
import LanguageWrite from "./pages/admin/universals/language-writes/LanguageWrite";
import LanguageUnderstand from "./pages/admin/universals/language-understands/LanguageUnderstand";
import Institutions from "./pages/admin/universals/institutions/Institutions";
import EducationLevels from "./pages/admin/universals/education-levels/EducationLevels";
import Courses from "./pages/admin/universals/courses/Courses";
import Majors from "./pages/admin/universals/majors/Majors";
import Skills from "./pages/admin/universals/skills/Skills";
import Softwares from "./pages/admin/universals/softwares/Softwares";
import Tools from "./pages/admin/universals/tools/Tools";
import Cultures from "./pages/admin/universals/cultures/Cultures";
import Personalities from "./pages/admin/universals/personalities/Personalities";
import Proficiencies from "./pages/admin/universals/proficiencies/Proficiencies";
import Genders from "./pages/admin/universals/genders/Genders";
import Positions from "./pages/admin/universals/positions/Positions";
import PositionLevels from "./pages/admin/universals/position-levels/PositionLevels";
import JobTypes from "./pages/admin/universals/job-types/JobTypes";
import ExperienceLevels from "./pages/admin/universals/experience-levels/ExperienceLevels";
import SalaryRanges from "./pages/admin/universals/salary-ranges/SalaryRanges";
import CompanySizes from "./pages/admin/universals/company-sizes/CompanySizes";
import CompanyTypes from "./pages/admin/universals/company-types/CompanyTypes";
import InterviewTypes from "./pages/admin/universals/interview-types/InterviewTypes";
import ApplicationStages from "./pages/admin/universals/application-stages/ApplicationStages";
import MetaKeywords from "./pages/admin/universals/meta-keywords/MetaKeywords";
import EmployerDetails from "./pages/admin/employers/components/EmployerDetails";

import NotVerifiedPage from "./pages/auth/NotVerifiedPage";
import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";
import Permissions from "./pages/admin/universals/permissions/Permissions";
import PreviewJobs from "./pages/app/jobs/preview-ekazi/PreviewJobs";
import FormsPage from "./pages/app/forms/FormsPage";
import NotificationsPage from "./pages/app/notifications/NotificationsPage";
import MessagesPage from "./pages/app/messages/MessagesPage";
import IndirectApplications from "./pages/app/applications/IndirectApplications";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
    },
  },
});

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <Toaster position="top-center" richColors />

          <BrowserRouter>
            <ScrollToTop />

            <Routes>
              <Route path="/" element={<Navigate to="/login" replace />} />

              {/* Auth */}
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/verification" element={<VerifyPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="/reset-password" element={<ResetPassword />} />
              <Route path="/not-verified" element={<NotVerifiedPage />} />

              <Route element={<ProtectedRoutes />}>
                {/* Employer and recruiter accounts, including staff (role 9) */}
                <Route
                  element={
                    <RoleRoute roles={[ROLES.EMPLOYER, ROLES.RECRUITER]} />
                  }
                >
                  <Route element={<AppLayout />}>
                    <Route path="/app">
                      {/* Unguarded: every permission guard redirects here */}
                      <Route path="dashboard" element={<Dashboard />} />
                      <Route path="reports" element={<Dashboard />} />

                      {/* Profile */}
                      <Route
                        element={
                          <RoleRoute permission={PERMISSIONS.VIEW_PROFILE} />
                        }
                      >
                        <Route path="profile" element={<AccountProfile />} />
                      </Route>
                      <Route
                        element={
                          <RoleRoute permission={PERMISSIONS.UPDATE_PROFILE} />
                        }
                      >
                        <Route
                          path="profile/create"
                          element={<CreateProfile />}
                        />
                        <Route
                          path="profile/edit"
                          element={<CreateProfile />}
                        />
                      </Route>

                      {/* Jobs */}
                      <Route
                        element={
                          <RoleRoute permission={PERMISSIONS.VIEW_JOBS} />
                        }
                      >
                        <Route path="jobs" element={<JobsPage />} />
                        <Route
                          path="jobs/preview-on-ekazi"
                          element={<PreviewJobs />}
                        />
                        <Route path="jobs/:id" element={<JobDetails />} />
                      </Route>
                      <Route
                        element={
                          <RoleRoute permission={PERMISSIONS.POST_JOB} />
                        }
                      >
                        <Route path="jobs/create" element={<CreateJob />} />
                      </Route>
                      <Route
                        element={
                          <RoleRoute permission={PERMISSIONS.EDIT_JOB} />
                        }
                      >
                        <Route path="jobs/:id/setup" element={<CreateJob />} />
                      </Route>
                      <Route
                        element={
                          <RoleRoute
                            permission={PERMISSIONS.VIEW_JOB_APPLICATIONS}
                          />
                        }
                      >
                        <Route
                          path="jobs/:id/applications"
                          element={<JobApplications />}
                        />
                        <Route
                          path="jobs/:id/applications/:stage"
                          element={<JobApplications />}
                        />
                      </Route>
                      <Route
                        element={
                          <RoleRoute
                            permission={PERMISSIONS.VIEW_INDIRECT_APPLICATIONS}
                          />
                        }
                      >
                        <Route
                          path="jobs/:id/indirect-applications"
                          element={<IndirectApplications />}
                        />
                      </Route>
                      <Route
                        element={
                          <RoleRoute
                            permission={PERMISSIONS.VIEW_POTENTIAL_CANDIDATES}
                          />
                        }
                      >
                        <Route
                          path="jobs/:id/potential-candidates"
                          element={<PotentialCandidates />}
                        />
                      </Route>

                      {/* Job seekers and applicants */}
                      <Route
                        element={
                          <RoleRoute permission={PERMISSIONS.VIEW_JOBSEEKERS} />
                        }
                      >
                        <Route
                          path="job-seekers"
                          element={<JobseekersPage />}
                        />
                      </Route>
                      <Route
                        element={
                          <RoleRoute permission={PERMISSIONS.VIEW_APPLICANTS} />
                        }
                      >
                        <Route path="applicants" element={<ApplicantsPage />} />
                      </Route>

                      {/* Client */}
                      <Route
                        element={
                          <RoleRoute
                            accountTypes={["recruiter"]}
                            permission={PERMISSIONS.VIEW_CLIENTS}
                          />
                        }
                      >
                        <Route path="clients" element={<ClientsPage />} />
                        <Route
                          element={
                            <RoleRoute
                              permission={PERMISSIONS.VIEW_CLIENT_DETAILS}
                            />
                          }
                        >
                          <Route
                            path="clients/:clientId"
                            element={<ClientDetails />}
                          />
                        </Route>
                        <Route
                          element={
                            <RoleRoute
                              permission={PERMISSIONS.CREATE_CLIENT_JOB}
                            />
                          }
                        >
                          <Route
                            path="clients/:clientId/jobs/create"
                            element={<CreateJob />}
                          />
                        </Route>
                        <Route
                          element={
                            <RoleRoute permission={PERMISSIONS.VIEW_JOBS} />
                          }
                        >
                          <Route
                            path="clients/:clientId/jobs/:id"
                            element={<JobDetails />}
                          />
                        </Route>
                        <Route
                          element={
                            <RoleRoute permission={PERMISSIONS.EDIT_JOB} />
                          }
                        >
                          <Route
                            path="clients/:clientId/jobs/:id/setup"
                            element={<CreateJob />}
                          />
                        </Route>
                        <Route
                          element={
                            <RoleRoute
                              permission={PERMISSIONS.VIEW_JOB_APPLICATIONS}
                            />
                          }
                        >
                          <Route
                            path="clients/:clientId/jobs/:id/applications"
                            element={<JobApplications />}
                          />
                          <Route
                            path="clients/:clientId/jobs/:id/applications/:stage"
                            element={<JobApplications />}
                          />
                        </Route>
                        <Route
                          element={
                            <RoleRoute
                              permission={
                                PERMISSIONS.VIEW_INDIRECT_APPLICATIONS
                              }
                            />
                          }
                        >
                          <Route
                            path="clients/:clientId/jobs/:id/indirect-applications"
                            element={<IndirectApplications />}
                          />
                        </Route>
                        <Route
                          element={
                            <RoleRoute
                              permission={PERMISSIONS.VIEW_POTENTIAL_CANDIDATES}
                            />
                          }
                        >
                          <Route
                            path="clients/:clientId/jobs/:id/potential-candidates"
                            element={<PotentialCandidates />}
                          />
                        </Route>
                      </Route>
                      {/* End client */}

                      <Route
                        element={
                          <RoleRoute permission={PERMISSIONS.VIEW_TASKS} />
                        }
                      >
                        <Route path="tasks" element={<TasksPage />} />
                      </Route>
                      <Route
                        element={
                          <RoleRoute permission={PERMISSIONS.VIEW_STAFF} />
                        }
                      >
                        <Route path="staff" element={<StaffPage />} />
                      </Route>
                      <Route
                        element={
                          <RoleRoute permission={PERMISSIONS.VIEW_FORMS} />
                        }
                      >
                        <Route path="forms" element={<FormsPage />} />
                      </Route>
                      <Route
                        element={
                          <RoleRoute
                            permission={PERMISSIONS.VIEW_SUBSCRIPTION}
                          />
                        }
                      >
                        <Route
                          path="subscription"
                          element={<SubscriptionPage />}
                        />
                      </Route>

                      <Route
                        element={
                          <RoleRoute permission={PERMISSIONS.VIEW_MESSAGES} />
                        }
                      >
                        <Route
                          path="correspondences"
                          element={<MessagesPage />}
                        />
                      </Route>

                      {/* Same permission the sidebar uses for these items */}
                      <Route
                        element={
                          <RoleRoute permission={PERMISSIONS.VIEW_SETTINGS} />
                        }
                      >
                        <Route
                          path="notifications"
                          element={<NotificationsPage />}
                        />
                        <Route path="settings" element={<SettingsPage />} />
                      </Route>
                    </Route>
                  </Route>
                </Route>

                {/* Admin routes */}
                <Route element={<RoleRoute roles={[ROLES.ADMIN]} />}>
                  <Route element={<AdminLayout />}>
                    <Route path="/admin">
                      <Route path="dashboard" element={<AdminDashboard />} />

                      <Route
                        path="employers"
                        element={<AdminEmployersPage />}
                      />
                      <Route
                        path="employers/:id"
                        element={<EmployerDetails />}
                      />

                      <Route
                        path="recruiters"
                        element={<AdminRecruitersPage />}
                      />
                      <Route
                        path="recruiters/:id"
                        element={<EmployerDetails />}
                      />

                      <Route
                        path="jobseekers"
                        element={<AdminJobseekersPage />}
                      />
                      <Route
                        path="freelancers"
                        element={<AdminFreelancersPage />}
                      />
                      <Route
                        path="applicants"
                        element={<AdminApplicantsPage />}
                      />

                      <Route path="jobs" element={<AdminJobsPage />} />

                      <Route path="articles" element={<AdminArticlesPage />} />
                      <Route
                        path="articles/create"
                        element={<CreateArticle />}
                      />
                      <Route
                        path="articles/:id/edit"
                        element={<UpdateArticle />}
                      />
                      <Route
                        path="subscriptions"
                        element={<AdminSubscriptionsPage />}
                      />
                      <Route path="reports" element={<AdminReportsPage />} />

                      <Route path="settings" element={<AdminSettingsPage />}>
                        <Route index element={<Countries />} />
                        <Route path="countries" element={<Countries />} />
                        <Route path="regions" element={<Regions />} />
                        <Route path="industries" element={<Industries />} />
                        <Route path="languages" element={<Languages />} />
                        <Route
                          path="language-read"
                          element={<LanguageRead />}
                        />
                        <Route
                          path="language-speak"
                          element={<LanguageSpeak />}
                        />
                        <Route
                          path="language-write"
                          element={<LanguageWrite />}
                        />
                        <Route
                          path="language-understand"
                          element={<LanguageUnderstand />}
                        />
                        <Route path="institutions" element={<Institutions />} />
                        <Route
                          path="education-level"
                          element={<EducationLevels />}
                        />
                        <Route path="courses" element={<Courses />} />
                        <Route path="majors" element={<Majors />} />
                        <Route path="skills" element={<Skills />} />
                        <Route path="softwares" element={<Softwares />} />
                        <Route path="tools" element={<Tools />} />
                        <Route path="cultures" element={<Cultures />} />
                        <Route
                          path="personalities"
                          element={<Personalities />}
                        />
                        <Route
                          path="proficiencies"
                          element={<Proficiencies />}
                        />
                        <Route path="genders" element={<Genders />} />
                        <Route path="positions" element={<Positions />} />
                        <Route
                          path="position-level"
                          element={<PositionLevels />}
                        />
                        <Route path="job-types" element={<JobTypes />} />
                        <Route
                          path="experience-levels"
                          element={<ExperienceLevels />}
                        />
                        <Route
                          path="salary-ranges"
                          element={<SalaryRanges />}
                        />
                        <Route
                          path="company-sizes"
                          element={<CompanySizes />}
                        />
                        <Route
                          path="company-types"
                          element={<CompanyTypes />}
                        />
                        <Route
                          path="interview-types"
                          element={<InterviewTypes />}
                        />
                        <Route
                          path="application-stages"
                          element={<ApplicationStages />}
                        />
                        <Route
                          path="meta-keywords"
                          element={<MetaKeywords />}
                        />
                        <Route path="permissions" element={<Permissions />} />
                      </Route>
                    </Route>
                  </Route>
                </Route>
              </Route>
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
};

export default App;
