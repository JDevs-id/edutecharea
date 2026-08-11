import HomeController from './HomeController'
import DashboardController from './DashboardController'
import Settings from './Settings'
import BlogController from './BlogController'
import Admin from './Admin'
const Controllers = {
    HomeController: Object.assign(HomeController, HomeController),
DashboardController: Object.assign(DashboardController, DashboardController),
Settings: Object.assign(Settings, Settings),
BlogController: Object.assign(BlogController, BlogController),
Admin: Object.assign(Admin, Admin),
}

export default Controllers