import React from "react";
import { Layout } from "../components/common/Layout";

export const ProfilePage: React.FC = () => {
  const user = {
    name: "Marry Doe",
    email: "Marry@Gmail.Com",
    imageUrl: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
    description:
      "Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam",
  };

  return (
    <Layout className="!bg-page !p-0 block" hasHeader={false}>
      <div className="bg-white px-6 pt-4 pb-4 shadow-[0_1px_3px_rgba(0,0,0,0.05)] animate-slide-up">
        <h1 className="text-xl font-medium text-text-primary">
          Account Settings
        </h1>
      </div>

      <div
        className="px-6 py-6 mt-[1px] animate-fade-in"
        style={{ animationDelay: "0.1s" }}
      >
        <div className="flex items-center gap-5 mb-8">
          <div className="relative w-[76px] h-[76px]">
            <img
              src={user.imageUrl}
              alt={user.name}
              className="w-full h-full rounded-full object-cover"
            />
            <div className="absolute bottom-0 right-0 bg-primary w-6 h-6 rounded-full flex items-center justify-center border-2 border-white cursor-pointer hover:bg-primary-dark transition-colors">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="white">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm4.59-12.42L10 14.17l-2.59-2.58L6 13l4 4 8-8z" />
              </svg>
            </div>
          </div>

          <div className="flex flex-col">
            <h2 className="text-[15px] font-semibold text-text-primary mb-1">
              {user.name}
            </h2>
            <p className="text-[14px] text-text-secondary">{user.email}</p>
          </div>
        </div>

        <p className="text-sm text-text-secondary leading-relaxed mb-8 border-dashed-custom pb-6">
          {user.description}
        </p>
        <p className="text-sm mt-[50vh] text-text-secondary leading-relaxed mb-8 border-dashed-custom pb-6"></p>
      </div>
    </Layout>
  );
};
