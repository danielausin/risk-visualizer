import React from 'react';
import type { Asset } from './types';
import {
  DatabaseIcon,
  ServiceIcon,
  ServerIcon,
  BuildingIcon,
  UserIcon,
  NetworkIcon,
} from './components/icons';

export const ASSETS: Record<string, Asset> = {
  // Layer 5: Business Process
  business_process: {
    id: 'business_process',
    name: 'Critical Business Process',
    layer: 5,
    description: 'Relies on all core applications.',
    icon: ServiceIcon,
    dependsOn: ['main_app', 'crm_system'],
    value: 1000,
  },
  
  // Layer 4: Applications
  main_app: {
    id: 'main_app',
    name: 'Main Application',
    layer: 4,
    description: 'Primary customer-facing app.',
    icon: ServerIcon,
    dependsOn: ['web_server'],
    value: 500,
  },
  crm_system: {
    id: 'crm_system',
    name: 'CRM System',
    layer: 4,
    description: 'Internal customer management.',
    icon: ServiceIcon,
    dependsOn: ['app_server'],
    value: 400,
  },
  
  // Layer 3: Application & Web Services
  web_server: {
    id: 'web_server',
    name: 'Web Server',
    layer: 3,
    description: 'Serves front-end content.',
    icon: ServerIcon,
    dependsOn: ['load_balancer'],
    value: 150,
  },
  load_balancer: {
    id: 'load_balancer',
    name: 'Load Balancer',
    layer: 3,
    description: 'Distributes traffic.',
    icon: NetworkIcon,
    dependsOn: ['app_server'],
    value: 100,
  },
  app_server: {
    id: 'app_server',
    name: 'Application Server',
    layer: 3,
    description: 'Runs business logic for apps.',
    icon: ServerIcon,
    dependsOn: ['database', 'crm_database'],
    value: 200,
  },
  database: {
    id: 'database',
    name: 'Main Database',
    layer: 3,
    description: 'Stores main application data.',
    icon: DatabaseIcon,
    dependsOn: ['datacenter'],
    value: 300,
  },
  crm_database: {
    id: 'crm_database',
    name: 'CRM Database',
    layer: 3,
    description: 'Stores CRM data.',
    icon: DatabaseIcon,
    dependsOn: ['datacenter'],
    value: 250,
  },


  // Layer 2: Physical Infrastructure
  datacenter: {
    id: 'datacenter',
    name: 'Data Center',
    layer: 2,
    description: 'Core physical infrastructure.',
    icon: BuildingIcon,
    dependsOn: ['facilities', 'personnel'],
    value: 400,
  },

  // Layer 1: Foundational
  facilities: {
    id: 'facilities',
    name: 'Facilities',
    layer: 1,
    description: 'Physical building, power, cooling.',
    icon: BuildingIcon,
    dependsOn: [],
    value: 250,
  },
  personnel: {
    id: 'personnel',
    name: 'Personnel',
    layer: 1,
    description: 'Staff who operate systems.',
    icon: UserIcon,
    dependsOn: [],
    value: 150,
  },
};

export const ASSET_HIERARCHY: Asset[][] = [
  [ASSETS.facilities, ASSETS.personnel],
  [ASSETS.datacenter],
  [ASSETS.database, ASSETS.crm_database, ASSETS.app_server, ASSETS.load_balancer, ASSETS.web_server],
  [ASSETS.main_app, ASSETS.crm_system],
  [ASSETS.business_process],
].reverse(); // Reverse to render top-down