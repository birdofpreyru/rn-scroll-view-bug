/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { Pressable, ScrollView, StatusBar, StyleSheet, useColorScheme, Text, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <Pressable style={styles.container}>
      <ScrollView>
        <Text style={styles.text}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean iaculis risus sit amet augue tristique ultricies. Duis imperdiet eros lectus, tempor ornare nisi rutrum ac. Integer nec arcu nisl. Suspendisse ut vulputate nisl. Suspendisse ornare, ex id varius pretium, enim diam tristique dui, eu convallis magna massa quis metus. Nulla eget dapibus massa. Cras vitae urna ullamcorper, elementum massa sed, accumsan sem. Nulla risus nisl, ultricies vitae convallis vitae, imperdiet ut mauris. Fusce vel lacus sit amet erat vestibulum bibendum a nec nibh. Ut faucibus nunc eget metus eleifend, eu gravida erat ultricies. Proin id tincidunt sapien.

          Nam vehicula tincidunt dolor, id placerat nibh sagittis ac. Nunc non nisl at erat finibus porta. Vivamus a ornare risus. Praesent mollis urna arcu, et molestie eros condimentum eget. Suspendisse commodo facilisis elit ut porttitor. Sed scelerisque varius nunc ut ornare. Etiam rhoncus accumsan ligula efficitur condimentum. Pellentesque bibendum in libero at fermentum. Proin ullamcorper suscipit urna at auctor. Pellentesque ut quam molestie justo sagittis tincidunt. Nunc ultricies suscipit velit, sit amet rutrum lacus mollis nec. In malesuada pharetra pharetra. Nullam in nisl nisi. Maecenas mattis lectus sit amet ornare rhoncus. Aliquam est augue, porta et ante id, rutrum viverra augue. Integer maximus molestie dolor vel sodales.

          Donec auctor, velit eget congue lobortis, est nulla placerat sem, id scelerisque mi magna eget massa. Maecenas nec nulla eget augue viverra tempus. Nullam porta congue iaculis. Nullam facilisis arcu tortor, a cursus purus pretium a. Vestibulum at lectus at risus ultricies congue convallis in magna. Sed tempus massa id sodales tempor. Sed viverra ante nisl, ac eleifend sem lobortis eu. Proin sit amet pretium sem. Sed rutrum eros sem, quis porta metus commodo a. Nullam mattis mi sit amet sapien consectetur varius. Aenean lacinia dictum ullamcorper. Nam bibendum tincidunt purus nec ornare.

          Duis dignissim sit amet urna eget blandit. Sed semper mauris vitae placerat auctor. Donec ac blandit lorem. Proin imperdiet porta odio varius convallis. Duis ac enim non orci cursus rhoncus eu at nulla. Ut rhoncus porta vehicula. Sed sit amet nulla nec lacus tempor luctus ac ac arcu. Morbi libero felis, eleifend ullamcorper est in, euismod commodo nisi. Proin pharetra eget erat non auctor. In a vulputate urna. Nulla felis nibh, posuere at sodales et, placerat vitae felis.

          Phasellus dictum cursus mi et vestibulum. Pellentesque ac nibh aliquam, porttitor felis eget, aliquet nisi. Donec consequat massa eget est porta consectetur. Mauris iaculis lectus quis metus scelerisque, et consequat neque iaculis. Aliquam pharetra neque et mi placerat molestie. Proin vitae mattis turpis, et aliquam est. Phasellus egestas feugiat nisi a interdum. Vivamus tempus ligula sit amet augue pellentesque, a aliquam dolor dignissim. Etiam non lectus porttitor, elementum justo ornare, faucibus mauris. Vivamus laoreet tristique massa. Sed venenatis tortor iaculis, feugiat eros eget, imperdiet dolor. Vivamus dictum mauris vel aliquam luctus. In eu velit sit amet sapien commodo feugiat. Integer lobortis sit amet est sit amet consequat. Praesent aliquet metus convallis nisl hendrerit, sed malesuada diam dapibus.

          Vestibulum sagittis quam at lacus maximus, vitae aliquam felis porttitor. Quisque condimentum tortor elementum faucibus aliquet. Mauris commodo hendrerit eros quis consequat. Cras sagittis tempor vehicula. Interdum et malesuada fames ac ante ipsum primis in faucibus. Mauris non malesuada tellus. Suspendisse id leo eget massa congue hendrerit.

          Maecenas quam eros, pellentesque vel enim eu, molestie vehicula magna. Cras pretium, nisl ac luctus ornare, purus velit interdum arcu, tempor euismod ante erat vel risus. Vestibulum ornare nisl ante, venenatis eleifend mi lacinia eu. Vestibulum posuere dictum tellus vel elementum. Donec dictum, tortor sit amet aliquam facilisis, lacus justo vestibulum odio, in pharetra tellus urna at mi. Aenean nibh dolor, varius at lectus imperdiet, laoreet ultrices sapien. Aenean aliquet malesuada cursus. Nam eleifend turpis at diam convallis auctor. Aenean sed commodo elit. Donec sodales nisi et leo dictum pulvinar. Vivamus sit amet lacus lectus. Aliquam pretium nunc vel libero pretium, id posuere dui malesuada.

          Curabitur sed nisi aliquam, ultrices tellus sed, fermentum felis. Morbi aliquam rutrum varius. Etiam justo sapien, venenatis et ornare vel, tempor vel risus. Morbi fringilla semper dignissim. Etiam facilisis lectus urna, nec lacinia sem ultricies eget. Sed bibendum dui sem, id mattis lectus auctor sit amet. Vestibulum semper nisi libero, malesuada imperdiet felis dictum id.

          Vivamus non turpis vel ligula convallis mattis. Phasellus eleifend ultrices nulla vel accumsan. Proin vitae iaculis eros. Nam viverra arcu ipsum, ac tempus ipsum tempus quis. Proin vel lacus a lectus dictum accumsan. Fusce non tellus pharetra eros iaculis porttitor vitae sed diam. In interdum nibh accumsan erat pulvinar, in lobortis elit dictum. Morbi dignissim dui eu laoreet luctus. Mauris et lobortis ligula. Sed congue convallis libero in ornare. Vivamus venenatis ullamcorper felis quis rutrum. Mauris quis rhoncus arcu. Curabitur gravida nisi sed elementum condimentum. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Morbi condimentum sed lorem sit amet suscipit.

          Nullam blandit felis sed tellus semper blandit. Vestibulum ac elit ex. Nullam vitae odio ipsum. Ut pulvinar lectus ut imperdiet pharetra. Suspendisse potenti. Cras ac pulvinar metus. Donec non porttitor orci. Maecenas venenatis augue felis, vitae porta ligula vulputate ac. Donec a ex ultrices, viverra justo ut, mollis tellus. Fusce pharetra, lorem nec posuere interdum, lorem dui pellentesque elit, a placerat lorem felis quis purus. Vivamus et nulla eleifend, pellentesque augue interdum, eleifend lorem. Praesent posuere elementum ante, eu porta libero malesuada in. Praesent eleifend, mauris in maximus viverra, nulla nulla cursus ex, at interdum mi velit non tortor. Sed congue ac est nec tincidunt. Nulla leo enim, malesuada ut risus venenatis, convallis sagittis augue.

          Quisque pharetra dictum turpis. Suspendisse neque arcu, vestibulum quis sagittis in, convallis non elit. Fusce nec lobortis enim, faucibus eleifend lorem. Morbi nec cursus nunc, et ultricies leo. Nulla ac lacus vel felis luctus scelerisque. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Aenean vulputate dolor massa, vitae mattis dui cursus nec. Sed at urna vel purus fringilla aliquam quis sed massa. Nullam at elit nulla. Morbi rhoncus, dui auctor aliquam auctor, mauris tortor ultrices est, at congue elit odio eget elit. Nunc vitae volutpat nisl. Sed maximus vel tellus non imperdiet. Vivamus congue fermentum neque, a tincidunt velit commodo ac. Nam imperdiet, justo a dignissim tincidunt, nunc nisl dapibus magna, eu porta odio ligula sed risus.

          Aliquam vel tincidunt libero, id vestibulum erat. Vivamus placerat massa ut metus interdum, vel ullamcorper lacus vehicula. Proin elementum erat at sapien vehicula, in porttitor odio consequat. Donec sollicitudin ligula ac magna pellentesque feugiat. Quisque ut risus quis massa varius bibendum. Aenean euismod dui dolor, quis bibendum ligula lacinia vel. Fusce odio arcu, sodales fringilla nunc at, laoreet pretium tortor. Etiam consequat erat id neque sodales, sed porttitor lorem rhoncus. Etiam id turpis nec eros ornare bibendum sed vel purus.

          Vivamus semper elementum nisl, quis suscipit lectus venenatis non. Curabitur molestie tellus sed justo consequat, eget consectetur sapien pellentesque. Praesent vulputate libero vel mi semper feugiat. Nam vitae arcu tempus dolor commodo maximus id et justo. Donec molestie tortor leo, non porta odio tempus dignissim. Mauris sapien dolor, posuere eu ultricies eu, consequat in nisl. Maecenas lacus augue, varius ac cursus in, aliquet in neque. Aliquam sed elit et ante suscipit varius ut nec eros. Donec feugiat lectus vitae sapien vulputate, eget pulvinar enim convallis.

          In quis augue euismod, imperdiet magna et, euismod nibh. Praesent et egestas quam, eget porttitor diam. Duis velit leo, blandit vitae leo in, hendrerit laoreet arcu. Sed non ornare velit, nec tempus magna. Pellentesque viverra dolor vel ante iaculis, non commodo risus accumsan. Aenean quis lorem vel neque hendrerit fringilla. Sed laoreet tellus at dolor consequat, vel gravida sapien dignissim. Vestibulum mollis massa ut justo lacinia pretium. Nullam maximus blandit lorem, non commodo sem vulputate eget. Aliquam ac nunc sit amet lorem dignissim tempus volutpat et lectus. Mauris ipsum ligula, maximus non turpis a, lobortis placerat metus. Integer accumsan velit quis enim tempor scelerisque. Sed sit amet risus eu dui accumsan rutrum. Mauris sed libero dui.

          Ut non eros eu arcu interdum mattis ut eu enim. Aliquam condimentum, quam id congue imperdiet, purus risus semper leo, nec pellentesque dui nulla vel quam. Phasellus at odio sed sem ullamcorper commodo. Nunc dignissim, lacus in lobortis imperdiet, ex urna rhoncus nulla, sit amet euismod massa nibh quis nibh. Proin condimentum neque auctor libero consequat molestie. Vivamus ac tempor nibh, tincidunt aliquet enim. Ut eget nulla felis. Cras ultrices ornare erat, sit amet porttitor metus blandit at. Donec non massa ac ligula egestas imperdiet. Curabitur efficitur feugiat lobortis.

          Vivamus in sem metus. Curabitur malesuada metus urna, lobortis fringilla metus gravida efficitur. Vestibulum pellentesque semper urna in tincidunt. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Mauris porta neque id libero iaculis placerat. Nullam varius purus sed luctus posuere. In consectetur ligula a faucibus feugiat.

          Maecenas ut facilisis orci. In hac habitasse platea dictumst. Cras in mi felis. Aenean ex nulla, porttitor sed dolor a, egestas luctus justo. Suspendisse maximus, ante id tristique consequat, nunc orci condimentum enim, eget pellentesque erat arcu at lacus. Sed quam est, aliquam sit amet libero rhoncus, suscipit sodales ligula. Nulla facilisi. Proin quis sapien arcu. Donec non urna sed tortor posuere ultricies. Suspendisse in mollis augue.

          Curabitur risus felis, vehicula id mattis et, euismod a eros. Integer metus quam, euismod ut nulla eget, mattis vehicula quam. Ut et odio quis ipsum pretium eleifend at id sapien. Etiam ac consectetur tortor, id ultrices erat. Integer dignissim sagittis sapien a fermentum. Nullam auctor auctor ultrices. Quisque nec suscipit lectus.

          Mauris eget ultricies est. Sed iaculis id tellus non sagittis. Curabitur non nunc vel augue vehicula faucibus. Etiam molestie sem sed eros ultricies aliquet at eget nunc. Donec in vulputate tellus, eget pulvinar dui. Quisque ultrices augue vitae pharetra tempor. Morbi luctus urna sed lacus convallis, eget volutpat nibh dapibus. Sed congue dui in venenatis porttitor. Suspendisse ultricies, mi ut accumsan cursus, sem quam commodo tellus, ut lobortis augue augue ut velit. Cras consectetur ultricies felis, quis efficitur ipsum fringilla ac. Nullam molestie laoreet eros, convallis tincidunt eros convallis sit amet. Ut quis accumsan diam. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Nam sodales, nulla non sollicitudin tincidunt, sapien ligula vestibulum nibh, quis finibus elit risus auctor augue.

          Aliquam erat volutpat. Duis vel ornare odio. Morbi vel felis et dolor suscipit malesuada. Donec interdum sapien id odio ultricies, gravida suscipit nulla pulvinar. Mauris elementum metus at ipsum tempor, et blandit mauris gravida. Quisque iaculis erat in nisi elementum, ut scelerisque orci porttitor. Fusce turpis erat, scelerisque in odio a, porttitor sollicitudin libero. Pellentesque id volutpat turpis. Sed fermentum eros lectus, in mollis urna porta sit amet. Etiam vel est eget nulla tempor mollis. Vestibulum euismod eu est non laoreet. Suspendisse malesuada ac augue sed dignissim. Sed gravida, purus id posuere rutrum, magna turpis auctor justo, ac suscipit lorem odio ac mauris. Sed eu sagittis eros. Pellentesque et molestie arcu, quis pulvinar ipsum. Quisque euismod augue sed lorem elementum semper.
        </Text>
      </ScrollView>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  text: {
    fontSize: 18,
  },
});

export default App;
