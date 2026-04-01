import Image from "next/image";
import { Camera } from "lucide-react";

export default function TeamCard({ member, image }) {
  return (
    <div className="flex flex-col">
      {/* Photo Area */}
      <div className="relative h-72 w-full overflow-hidden rounded-2xl">
        {image ? (
          <Image
            src={image}
            alt={member.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center img-placeholder">
            <Camera className="size-8 text-white/30" aria-hidden />
          </div>
        )}
      </div>

      {/* Text Content */}
      <div className="mt-4">
        <h3 className="font-heading text-xl text-text">{member.name}</h3>
        <p className="mt-1 font-body text-sm font-medium text-accent">
          {member.role}
        </p>
        <p className="mt-2 font-body text-sm leading-relaxed text-text-secondary">
          {member.bio}
        </p>
      </div>
    </div>
  );
}
