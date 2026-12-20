import { UserRound } from 'lucide-react';
import { useState } from 'react';
import { ADVISORY_TEAM, LEADERSHIP_TEAM, type TeamMember } from '../data/pharexcelData';
import { useLanguage } from '../i18n/LanguageContext';

function ProfileCard({ member }: { member: TeamMember }) {
  const { t } = useLanguage();
  const [failed, setFailed] = useState(false);
  const translated =
    t.leadership.members[member.id as keyof typeof t.leadership.members];

  return (
    <article className="bg-white border border-[#DCE4EA] rounded-lg overflow-hidden flex flex-col">
      <div className="aspect-[4/5] w-full overflow-hidden bg-[#7D7F82]">
        {!failed ? (
          <img
            src={member.photoUrl}
            alt={translated?.photoAlt ?? member.photoAlt}
            onError={() => setFailed(true)}
            className={`w-full h-full ${member.photoClassName}`}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-[#09354B] text-white/80">
            <UserRound className="w-12 h-12 mb-2" aria-hidden="true" />
            <span className="font-display text-sm font-medium">{member.name}</span>
          </div>
        )}
      </div>

      <div className="p-6 sm:p-7 flex-1 flex flex-col">
        <h3 className="font-display text-[21px] font-bold tracking-[-0.015em] text-[#09354B] leading-[1.25]">
          {member.name}
        </h3>
        <p className="mt-1 text-[13.5px] font-medium text-[#0E668A]">
          {translated?.designation ?? member.designation}
        </p>
        <p className="mt-3.5 pt-3.5 border-t border-[#EDF2F5] text-[14.5px] leading-[1.6] text-[#465866]">
          {translated?.summary ?? member.summary}
        </p>
      </div>
    </article>
  );
}

interface LeadershipAdvisorySectionProps {
  asStandalonePage?: boolean;
}

export function LeadershipAdvisorySection({
  asStandalonePage = false,
}: LeadershipAdvisorySectionProps) {
  const { t } = useLanguage();
  const SectionHeading = asStandalonePage ? 'h2' : 'h3';

  return (
    <div className="space-y-14 lg:space-y-16">
      <div>
        <SectionHeading className="font-display text-[24px] sm:text-[26px] font-bold tracking-[-0.02em] text-[#09354B] pb-4 border-b border-[#DCE4EA]">
          {t.leadership.leadershipHeading}
        </SectionHeading>
        <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {LEADERSHIP_TEAM.map((member) => (
            <ProfileCard key={member.id} member={member} />
          ))}
        </div>
      </div>

      <div>
        <SectionHeading className="font-display text-[24px] sm:text-[26px] font-bold tracking-[-0.02em] text-[#09354B] pb-4 border-b border-[#DCE4EA]">
          {t.leadership.advisoryHeading}
        </SectionHeading>
        <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {ADVISORY_TEAM.map((member) => (
            <ProfileCard key={member.id} member={member} />
          ))}
        </div>
      </div>
    </div>
  );
}
