import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { Avatar } from '@radix-ui/themes';

export default function ProfileMenu() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button className="cursor-pointer">
          <Avatar
            radius="full"
            size="3"
            src="https://i.pravatar.cc/150?img=3" // 👈 Replace this with your user's image URL
            fallback="VS"
          />
        </button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Content className="bg-white p-2 rounded shadow w-48 mt-2">
        <DropdownMenu.Item className="hover:bg-gray-100 px-3 py-2 rounded">
          Add a new Job
        </DropdownMenu.Item>
        <DropdownMenu.Separator className="h-px bg-gray-200 my-1" />
        <DropdownMenu.Item className="hover:bg-gray-100 px-3 py-2 rounded">
          Edit Profile
        </DropdownMenu.Item>
        <DropdownMenu.Item className="hover:bg-gray-100 px-3 py-2 rounded">
          Logout
        </DropdownMenu.Item>
        <DropdownMenu.Item className="hover:bg-red-100 text-red-600 px-3 py-2 rounded">
          Delete Account
        </DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
