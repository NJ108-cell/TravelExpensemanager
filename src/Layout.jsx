import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { MapPin, Plus, List, LayoutDashboard, LogOut, Shield, Trophy, BarChart3 } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";

const navigationItems = [
  {
    title: "Dashboard",
    url: createPageUrl("Dashboard"),
    icon: LayoutDashboard,
  },
  {
    title: "Capture Trip",
    url: createPageUrl("CaptureTrip"),
    icon: Plus,
  },
  {
    title: "My Trips",
    url: createPageUrl("TripList"),
    icon: List,
  },
  {
    title: "Analytics",
    url: createPageUrl("Analytics"),
    icon: BarChart3,
  },
  {
    title: "Rewards",
    url: createPageUrl("Gamification"),
    icon: Trophy,
  },
];

const adminNavItems = [
  {
    title: "Admin Panel",
    url: createPageUrl("AdminDashboard"),
    icon: Shield,
  },
];

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const { data: user } = useQuery({
    queryKey: ['currentUser'],
    queryFn: () => base44.auth.me(),
  });

  const handleLogout = () => {
    base44.auth.logout();
  };

  return (
    <SidebarProvider>
      <style>{`
        :root {
          --primary-black: #0a0a0a;
          --secondary-black: #0f0f0f;
          --tertiary-black: #141414;
          --secondary-grey: #1a1a1a;
          --tertiary-grey: #2a2a2a;
          --light-grey: #B0B0B0;
          --golden-yellow: #FFD700;
          --golden-accent: #FFC300;
          --neo-white: #F9FAFB;
        }
        
        body {
          background: linear-gradient(135deg, #0a0a0a 0%, #141414 100%);
          color: var(--neo-white);
        }
        
        .gradient-bg {
          background: linear-gradient(135deg, var(--secondary-grey) 0%, var(--tertiary-grey) 100%);
        }
        
        .golden-glow {
          box-shadow: 0 0 20px rgba(255, 215, 0, 0.3);
        }
        
        .hover-lift {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .hover-lift:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(255, 215, 0, 0.2);
        }
      `}</style>
      <div className="min-h-screen flex w-full" style={{ background: 'linear-gradient(135deg, #0a0a0a 0%, #141414 100%)' }}>
        <Sidebar className="border-r border-[#1a1a1a]" style={{ background: '#0a0a0a' }}>
          <SidebarHeader className="border-b border-[#1a1a1a] p-6" style={{ background: '#0f0f0f' }}>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center relative overflow-hidden"
                   style={{ background: 'linear-gradient(135deg, #FFD700 0%, #FFC300 100%)' }}>
                <MapPin className="w-6 h-6 text-[#0a0a0a]" />
              </div>
              <div>
                <h2 className="font-bold text-lg text-[#F9FAFB]">NATPAC</h2>
                <p className="text-xs text-[#B0B0B0]">Travel Data System</p>
              </div>
            </div>
          </SidebarHeader>
          
          <SidebarContent className="p-3" style={{ background: '#0a0a0a' }}>
            <SidebarGroup>
              <SidebarGroupLabel className="text-xs font-semibold text-[#B0B0B0] uppercase tracking-wider px-3 py-3">
                Main Menu
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {navigationItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton 
                        asChild 
                        className={`hover:bg-[#1a1a1a] transition-all duration-300 rounded-xl mb-1 group ${
                          location.pathname === item.url ? 'bg-gradient-to-r from-[#FFD700] to-[#FFC300] text-[#0a0a0a]' : 'text-[#F9FAFB]'
                        }`}
                      >
                        <Link to={item.url} className="flex items-center gap-3 px-4 py-3">
                          <item.icon className={`w-5 h-5 ${location.pathname === item.url ? 'text-[#0a0a0a]' : 'text-[#FFD700]'} group-hover:scale-110 transition-transform duration-300`} />
                          <span className="font-medium">{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            {user?.role === 'admin' && (
              <SidebarGroup className="mt-4">
                <SidebarGroupLabel className="text-xs font-semibold text-[#FFD700] uppercase tracking-wider px-3 py-3">
                  Administration
                </SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {adminNavItems.map((item) => (
                      <SidebarMenuItem key={item.title}>
                        <SidebarMenuButton 
                          asChild 
                          className={`hover:bg-[#1a1a1a] transition-all duration-300 rounded-xl mb-1 group ${
                            location.pathname === item.url ? 'bg-gradient-to-r from-[#FFD700] to-[#FFC300] text-[#0a0a0a]' : 'text-[#F9FAFB]'
                          }`}
                        >
                          <Link to={item.url} className="flex items-center gap-3 px-4 py-3">
                            <item.icon className={`w-5 h-5 ${location.pathname === item.url ? 'text-[#0a0a0a]' : 'text-[#FFD700]'} group-hover:scale-110 transition-transform duration-300`} />
                            <span className="font-medium">{item.title}</span>
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            )}
          </SidebarContent>

          <SidebarFooter className="border-t border-[#1a1a1a] p-4" style={{ background: '#0f0f0f' }}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center"
                     style={{ background: 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)' }}>
                  <span className="text-[#FFD700] font-bold text-sm">{user?.full_name?.[0] || 'U'}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-[#F9FAFB] text-sm truncate">{user?.full_name || 'User'}</p>
                  <p className="text-xs text-[#B0B0B0] truncate">{user?.email}</p>
                </div>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:scale-105"
              style={{ background: 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)', color: '#F9FAFB' }}
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </SidebarFooter>
        </Sidebar>

        <main className="flex-1 flex flex-col">
          <header className="border-b border-[#1a1a1a] px-6 py-4 md:hidden" style={{ background: '#0a0a0a' }}>
            <div className="flex items-center gap-4">
              <SidebarTrigger className="hover:bg-[#1a1a1a] p-2 rounded-lg transition-colors duration-300" />
              <h1 className="text-xl font-bold text-[#F9FAFB]">NATPAC Travel Data</h1>
            </div>
          </header>

          <div className="flex-1 overflow-auto">
            {children}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}