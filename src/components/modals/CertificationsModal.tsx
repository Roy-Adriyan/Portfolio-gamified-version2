import { certifications } from '@/data/resumeData';
import { Award, ExternalLink } from 'lucide-react';

const issuerColors: Record<string, string> = {
  'Oracle': 'neon-orange',
  'Fortinet': 'primary',
  'Amazon Web Services': 'accent',
  'Google Cloud': 'secondary',
};

const issuerIcons: Record<string, string> = {
  'Oracle': '☁️',
  'Fortinet': '🛡️',
  'Amazon Web Services': '⚡',
  'Google Cloud': '🌐',
};

const CertificationsModal = () => {
  return (
    <div className="space-y-6">
      <p className="text-sm text-muted-foreground text-center mb-6">
        Official badges earned from legendary guilds. Each certification represents mastery of powerful skills!
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        {certifications.map((cert) => {
          const color = issuerColors[cert.issuer] || 'primary';
          const icon = issuerIcons[cert.issuer] || '🏆';

          return (
            <div
              key={cert.id}
              className={`
                relative bg-muted/20 border-2 
                ${color === 'neon-orange' ? 'border-neon-orange' : ''}
                ${color === 'primary' ? 'border-primary' : ''}
                ${color === 'accent' ? 'border-accent' : ''}
                ${color === 'secondary' ? 'border-secondary' : ''}
                p-4 group hover:scale-[1.02] transition-transform
                badge-shine
              `}
              style={{
                boxShadow: '4px 4px 0 0 hsl(var(--border))',
              }}
            >
              {/* Badge Icon */}
              <div className="flex items-start justify-between mb-3">
                <div 
                  className={`
                    w-12 h-12 flex items-center justify-center
                    ${color === 'neon-orange' ? 'bg-neon-orange/20 border-neon-orange' : ''}
                    ${color === 'primary' ? 'bg-primary/20 border-primary' : ''}
                    ${color === 'accent' ? 'bg-accent/20 border-accent' : ''}
                    ${color === 'secondary' ? 'bg-secondary/20 border-secondary' : ''}
                    border-2
                  `}
                >
                  <span className="text-2xl">{icon}</span>
                </div>
                <Award 
                  className={`
                    w-5 h-5 
                    ${color === 'neon-orange' ? 'text-neon-orange' : ''}
                    ${color === 'primary' ? 'text-primary' : ''}
                    ${color === 'accent' ? 'text-accent' : ''}
                    ${color === 'secondary' ? 'text-secondary' : ''}
                  `}
                />
              </div>

              {/* Cert Info */}
              <h4 
                className={`
                  font-pixel text-[10px] mb-1
                  ${color === 'neon-orange' ? 'text-neon-orange' : ''}
                  ${color === 'primary' ? 'text-primary' : ''}
                  ${color === 'accent' ? 'text-accent' : ''}
                  ${color === 'secondary' ? 'text-secondary' : ''}
                `}
              >
                {cert.title}
              </h4>
              <p className="text-xs text-muted-foreground mb-2">
                {cert.issuer}
              </p>

              {/* Meta Info */}
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
                <span className="font-pixel text-[8px] text-muted-foreground">
                  📅 {cert.date}
                </span>
                {(cert.credentialId || cert.credentialUrl) && (
                  <a 
                    href={cert.credentialUrl || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[8px] text-primary hover:text-secondary transition-colors"
                  >
                    <ExternalLink className="w-3 h-3" />
                    Verify
                  </a>
                )}
              </div>

              {/* Decorative corner */}
              <div 
                className={`
                  absolute -top-1 -right-1 w-6 h-6 
                  ${color === 'neon-orange' ? 'bg-neon-orange' : ''}
                  ${color === 'primary' ? 'bg-primary' : ''}
                  ${color === 'accent' ? 'bg-accent' : ''}
                  ${color === 'secondary' ? 'bg-secondary' : ''}
                  flex items-center justify-center
                `}
              >
                <span className="text-xs">✓</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Total badges */}
      <div className="text-center mt-6 p-3 bg-muted/30 border border-border">
        <p className="font-pixel text-[10px] text-primary">
          🏆 Total Certifications: {certifications.length}
        </p>
      </div>
    </div>
  );
};

export default CertificationsModal;
