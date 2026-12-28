import {
  NavigationMenu,
  NavigationTrigger,
  NavigationContent,
  NavigationItem,
  NavigationList,
  NavigationLink,
} from "../../src";

export default { title: "Patterns/Navigation", id: "composition" };

export function SiteNavigation() {
  return (
    <NavigationMenu aria-label="Archive">
      <NavigationList>
        <NavigationItem>
          <NavigationTrigger>Works</NavigationTrigger>
          <NavigationContent>
            <NavigationLink href="#drawings">Drawings</NavigationLink>
            <NavigationLink href="#websites">Websites</NavigationLink>
          </NavigationContent>
        </NavigationItem>
        <NavigationItem>
          <NavigationLink href="#info">Information</NavigationLink>
        </NavigationItem>
      </NavigationList>
    </NavigationMenu>
  );
}

SiteNavigation.storyName = "Site navigation";
