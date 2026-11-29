import { AvatarGroup } from "@/components/ui/avatar-group";

function Demo() {
  return (
    <>
      <AvatarGroup
        avatars={[
          {
            src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
            label: "aimwear_me",
          },
          {
            src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80",
            label: "aimart",
          },
          {
            src: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80",
            label: "aimwear_hub",
          },
          {
            src: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&auto=format&fit=crop&q=80",
            label: "aimwear_podcast",
          },
        ]}
        maxVisible={4}
        size={45}
      />
    </>
  );
}

export { Demo };
export default Demo;

