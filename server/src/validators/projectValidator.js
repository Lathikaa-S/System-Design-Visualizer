import AppError from '../errors/AppError.js';

const allowedTypes = new Set([
  'Client', 'Web App', 'Mobile App', 'API Server', 'Load Balancer',
  'Database', 'Cache', 'Queue', 'External API', 'Authentication Service',
]);

function text(value, maximum = 500) {
  if (value === undefined || value === null) return '';
  if (typeof value !== 'string' || value.length > maximum) throw new AppError(400, 'Invalid project data.');
  return value.trim();
}

export function validateProject(body) {
  const project = {
    name: text(body?.name, 120),
    description: text(body?.description, 1000),
    components: body?.components ?? [],
    connections: body?.connections ?? [],
  };
  if (!project.name || !Array.isArray(project.components) || !Array.isArray(project.connections)) {
    throw new AppError(400, 'Invalid project data.');
  }
  if (project.components.length > 200 || project.connections.length > 500) {
    throw new AppError(413, 'Architecture exceeds the supported graph size.');
  }

  const componentIds = new Set();
  project.components = project.components.map((component) => {
    const id = text(component?.id, 80);
    const type = text(component?.type, 60);
    const name = text(component?.name, 120);
    if (!id || componentIds.has(id) || !allowedTypes.has(type) || !name
      || !Number.isFinite(component?.position?.x) || !Number.isFinite(component?.position?.y)) {
      throw new AppError(400, 'Invalid or duplicate component data.');
    }
    componentIds.add(id);
    return {
      id, type, name,
      technology: text(component.technology, 120),
      description: text(component.description, 500),
      position: { x: component.position.x, y: component.position.y },
      configuration: component.configuration && typeof component.configuration === 'object'
        && !Array.isArray(component.configuration) ? component.configuration : {},
    };
  });

  const connectionIds = new Set();
  project.connections = project.connections.map((connection) => {
    const id = text(connection?.id, 80);
    const source = text(connection?.source, 80);
    const target = text(connection?.target, 80);
    if (!id || connectionIds.has(id) || !componentIds.has(source) || !componentIds.has(target)) {
      throw new AppError(400, 'Invalid connection data or missing endpoint.');
    }
    connectionIds.add(id);
    return {
      id, source, target,
      protocol: text(connection.protocol, 40),
      label: text(connection.label, 120),
    };
  });
  return project;
}
