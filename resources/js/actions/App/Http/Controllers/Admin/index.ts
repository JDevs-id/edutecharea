import DashboardController from './DashboardController'
import SiteSettingController from './SiteSettingController'
import FeatureController from './FeatureController'
import FocusAreaController from './FocusAreaController'
import ServiceController from './ServiceController'
import TestimonialController from './TestimonialController'
import PartnerController from './PartnerController'
import ProjectController from './ProjectController'
import BlogPostController from './BlogPostController'
import UserController from './UserController'
const Admin = {
    DashboardController: Object.assign(DashboardController, DashboardController),
SiteSettingController: Object.assign(SiteSettingController, SiteSettingController),
FeatureController: Object.assign(FeatureController, FeatureController),
FocusAreaController: Object.assign(FocusAreaController, FocusAreaController),
ServiceController: Object.assign(ServiceController, ServiceController),
TestimonialController: Object.assign(TestimonialController, TestimonialController),
PartnerController: Object.assign(PartnerController, PartnerController),
ProjectController: Object.assign(ProjectController, ProjectController),
BlogPostController: Object.assign(BlogPostController, BlogPostController),
UserController: Object.assign(UserController, UserController),
}

export default Admin