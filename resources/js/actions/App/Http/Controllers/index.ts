import HomeController from './HomeController'
import ResearchController from './ResearchController'
import DashboardController from './DashboardController'
import Settings from './Settings'
import BlogController from './BlogController'
import Admin from './Admin'
const Controllers = {
    HomeController: Object.assign(HomeController, HomeController),
ResearchController: Object.assign(ResearchController, ResearchController),
DashboardController: Object.assign(DashboardController, DashboardController),
Settings: Object.assign(Settings, Settings),
BlogController: Object.assign(BlogController, BlogController),
Admin: Object.assign(Admin, Admin),
}

export default Controllers