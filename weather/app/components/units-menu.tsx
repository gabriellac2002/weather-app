"use client";

import { Button, Menu } from "@mantine/core";
import { IconSettings } from "@tabler/icons-react";
import { IoIosArrowDown } from "react-icons/io";

export default function UnitsMenu() {
  return (
    <Menu closeOnItemClick={false}>
      <Menu.Target>
        <Button
          variant="filled"
          leftSection={<IconSettings size={16} />}
          rightSection={<IoIosArrowDown size={16} />}
        >
          Units
        </Button>
      </Menu.Target>

      <Menu.Dropdown
        style={{
          backgroundColor: "hsl(243, 27%, 20%)",
          border: "none",
        }}
      >
        <Menu.Item c="white">Switch to Imperial</Menu.Item>
        <Menu.Label>Temperature</Menu.Label>
        <Menu.Item c="white">Celsius (°C)</Menu.Item>
        <Menu.Item c="white">Fahrenheit (°F)</Menu.Item>

        <Menu.Divider />

        <Menu.Label>Wind Speed</Menu.Label>
        <Menu.Item c="white">km/h</Menu.Item>
        <Menu.Item c="white">mph</Menu.Item>

        <Menu.Divider />

        <Menu.Label>Precipitation</Menu.Label>
        <Menu.Item c="white">Millimeters (mm)</Menu.Item>
        <Menu.Item c="white">Inches (in)</Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
}
