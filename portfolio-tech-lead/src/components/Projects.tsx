import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Star, Users, Calendar } from 'lucide-react';

const Projects: React.FC = () => {
  const projects = [
    {
      title: 'E-commerce Platform',
      description: 'Plataforma completa de e-commerce com arquitetura de microserviços, suportando mais de 1 milhão de usuários simultâneos.',
      image: '/api/placeholder/600/400',
      technologies: ['React', 'Node.js', 'PostgreSQL', 'Redis', 'AWS', 'Docker'],
      features: [
        'Sistema de pagamentos integrado',
        'Dashboard de analytics em tempo real',
        'API RESTful escalável',
        'Sistema de notificações push'
      ],
      stats: {
        users: '1M+',
        performance: '99.9%',
        team: '8 devs'
      },
      links: {
        live: 'https://ecommerce-demo.com',
        github: 'https://github.com/joaosilva/ecommerce'
      },
      status: 'Produção'
    },
    {
      title: 'Task Management System',
      description: 'Sistema de gestão de tarefas com funcionalidades avançadas de colaboração e integração com ferramentas de desenvolvimento.',
      image: '/api/placeholder/600/400',
      technologies: ['Vue.js', 'Python', 'FastAPI', 'MongoDB', 'WebSocket'],
      features: [
        'Colaboração em tempo real',
        'Integração com Git',
        'Relatórios automatizados',
        'Sistema de permissões granular'
      ],
      stats: {
        users: '500+',
        performance: '99.5%',
        team: '5 devs'
      },
      links: {
        live: 'https://tasks-demo.com',
        github: 'https://github.com/joaosilva/taskmanager'
      },
      status: 'Produção'
    },
    {
      title: 'Real-time Analytics Dashboard',
      description: 'Dashboard de analytics em tempo real para monitoramento de aplicações e métricas de negócio com visualizações interativas.',
      image: '/api/placeholder/600/400',
      technologies: ['React', 'D3.js', 'WebSocket', 'InfluxDB', 'Grafana'],
      features: [
        'Visualizações interativas',
        'Alertas inteligentes',
        'Exportação de relatórios',
        'API de métricas customizadas'
      ],
      stats: {
        users: '200+',
        performance: '99.8%',
        team: '4 devs'
      },
      links: {
        live: 'https://analytics-demo.com',
        github: 'https://github.com/joaosilva/analytics'
      },
      status: 'Produção'
    },
    {
      title: 'Mobile Banking App',
      description: 'Aplicativo mobile de banco digital com funcionalidades completas de transações, investimentos e gestão financeira.',
      image: '/api/placeholder/600/400',
      technologies: ['React Native', 'Node.js', 'PostgreSQL', 'JWT', 'AWS'],
      features: [
        'Transações em tempo real',
        'Biometria e segurança avançada',
        'Investimentos automatizados',
        'Suporte a múltiplas moedas'
      ],
      stats: {
        users: '50K+',
        performance: '99.9%',
        team: '12 devs'
      },
      links: {
        live: 'https://banking-demo.com',
        github: 'https://github.com/joaosilva/banking'
      },
      status: 'Beta'
    }
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Projetos Realizados</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Projetos que demonstram minha experiência em desenvolvimento full-stack e liderança técnica.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-gray-50 rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              {/* Project Image */}
              <div className="h-48 bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center">
                <div className="text-white text-6xl font-bold">
                  {project.title.charAt(0)}
                </div>
              </div>

              <div className="p-6 space-y-4">
                {/* Header */}
                <div className="flex justify-between items-start">
                  <h3 className="text-xl font-bold text-gray-900">{project.title}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    project.status === 'Produção' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {project.status}
                  </span>
                </div>

                <p className="text-gray-600 leading-relaxed">{project.description}</p>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 py-4 border-y border-gray-200">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">{project.stats.users}</div>
                    <div className="text-xs text-gray-500">Usuários</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">{project.stats.performance}</div>
                    <div className="text-xs text-gray-500">Uptime</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">{project.stats.team}</div>
                    <div className="text-xs text-gray-500">Equipe</div>
                  </div>
                </div>

                {/* Features */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Principais Funcionalidades:</h4>
                  <ul className="space-y-1">
                    {project.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-2 text-sm text-gray-600">
                        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Tecnologias:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Links */}
                <div className="flex gap-4 pt-4">
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <ExternalLink size={16} />
                    Ver Projeto
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <Github size={16} />
                    Código
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-8"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Interessado em ver mais projetos?
          </h3>
          <p className="text-gray-600 mb-6">
            Visite meu GitHub para ver todos os projetos e contribuições.
          </p>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="https://github.com/joaosilva"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
          >
            <Github size={20} />
            Ver no GitHub
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;