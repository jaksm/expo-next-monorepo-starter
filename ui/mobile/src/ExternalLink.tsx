import { Link } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import React from 'react';
import { Platform } from 'react-native';

type ExternalLinkProps = Omit<React.ComponentProps<typeof Link>, 'href'> & {
  href: string;
};

export function ExternalLink(props: ExternalLinkProps) {
  const { href, onPress, ...restProps } = props;

  const handlePress = (
    e: Parameters<NonNullable<React.ComponentProps<typeof Link>['onPress']>>[0]
  ) => {
    if (Platform.OS !== 'web') {
      // Prevent the default behavior of linking to the default browser on native.
      e.preventDefault();
      // Open the link in an in-app browser.
      WebBrowser.openBrowserAsync(href);
    }
    // Call the original onPress if provided
    onPress?.(e);
  };

  // Cast the Link to work with external URLs
  const LinkComponent = Link as React.ComponentType<
    Omit<React.ComponentProps<typeof Link>, 'href'> & { href: string }
  >;

  return (
    <LinkComponent
      target="_blank"
      {...restProps}
      href={href}
      onPress={handlePress}
    />
  );
}
