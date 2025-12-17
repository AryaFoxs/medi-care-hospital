import Image from 'next/image';
import { IconUser } from '@tabler/icons-react';

interface AuthorBioProps {
  name: string;
  image?: string;
  bio?: string;
}

export default function AuthorBio({ name, image, bio }: AuthorBioProps) {
  return (
    <div className="flex items-start gap-4 p-6 bg-neutral-50 dark:bg-neutral-800/50 rounded-2xl my-8">
      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center flex-shrink-0 overflow-hidden">
        {image ? (
          <Image
            src={image}
            alt={name}
            width={64}
            height={64}
            className="w-full h-full object-cover"
          />
        ) : (
          <IconUser className="w-8 h-8 text-white" />
        )}
      </div>
      <div>
        <p className="text-sm text-neutral-500 dark:text-neutral-400">Ditulis oleh</p>
        <h4 className="font-semibold text-neutral-900 dark:text-white">{name}</h4>
        {bio && (
          <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">{bio}</p>
        )}
      </div>
    </div>
  );
}
