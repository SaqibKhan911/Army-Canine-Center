import 'dart:io';

import 'package:cached_network_image/cached_network_image.dart';
import 'package:flutter/cupertino.dart';
import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:google_fonts/google_fonts.dart' hide Config;
import 'package:wallpapers/Ads/native_ad_card.dart';
import 'package:wallpapers/Ads/rewarded_ad.dart';
import 'package:wallpapers/Models/unlock_wallpaper.dart';
import 'package:wallpapers/Models/wallpapers.dart';
import 'package:wallpapers/Styles/Loadings.dart';
import 'package:wallpapers/Styles/Strings.dart';
import 'package:wallpapers/Styles/styles.dart';
import 'package:wallpapers/Styles/toast.dart';
import 'package:wallpapers/config.dart';
import 'package:wallpapers/widgets/animated_cards.dart';
import 'package:wallpapers/widgets/moreappsslider.dart';
import 'package:wallpapers/widgets/show_category_wallpapers.dart';
import 'package:wallpapers/widgets/show_search.dart';
import 'package:wallpapers/widgets/show_wallpaper.dart';

class ShowRecent extends StatefulWidget {
  const ShowRecent({super.key});

  @override
  State<ShowRecent> createState() => _ShowRecentState();
}

class _ShowRecentState extends State<ShowRecent> {
  void loadmore() {
    api.incrementPageCount(() {
      api.fetch_New_Wallpapers(api.recentorder);
    }, api.recentPage);
  }

  final RewardedAdPage _rewardedAd = RewardedAdPage();

  @override
  void initState() {
    super.initState();
    RewardedAdPage.initializeRewardedAd();
  }

  @override
  Widget build(BuildContext context) {
    return Obx(() {
      return NotificationListener<ScrollNotification>(
        onNotification: (ScrollNotification scrollInfo) {
          if (!api.recentisLoading.value &&
              api.recenthasMore &&
              scrollInfo.metrics.pixels == scrollInfo.metrics.maxScrollExtent &&
              scrollInfo.metrics.axis == Axis.vertical) {
            loadmore();
            Toast.showToast(context, "Loading More!",
                "Please Wait Loading More Wallpapers", 500);
          }
          return true;
        },
        child: RefreshIndicator(
          strokeWidth: 3.5,
          color: Color(Styles().MainAccent),
          backgroundColor: Colors.white,
          onRefresh: _refreshData,
          child: SingleChildScrollView(
            controller: c.scrollController,
            child: Column(
              mainAxisAlignment: MainAxisAlignment.start,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Padding(
                  padding: const EdgeInsets.only(top: 5, left: 15, right: 15),
                  child: TextField(
                    decoration: InputDecoration(
                      prefixIcon: Icon(CupertinoIcons.search),
                      hintText: "${Strings().searchBar}",
                      filled: true,
                      fillColor: Colors.white,
                      hintStyle:
                          GoogleFonts.poppins(fontWeight: FontWeight.w500),
                      border: OutlineInputBorder(
                        borderRadius: BorderRadius.circular(30),
                        borderSide: BorderSide.none,
                      ),
                    ),
                    onSubmitted: (value) {
                      c.searchCounts++;
                      Navigator.push(
                          context,
                          MaterialPageRoute(
                              builder: (context) => ShowSearch(search: value)));
                    },
                  ),
                ),
                Platform.isAndroid
                    ? Padding(
                        padding:
                            const EdgeInsets.only(left: 15, top: 15, right: 15),
                        child: Text(
                          "More Apps",
                          style: GoogleFonts.poppins(
                              fontSize: 22,
                              fontWeight: FontWeight.w700,
                              color: const Color(0xff1B1926)),
                        ),
                      )
                    : const SizedBox(height: 1),
                const SizedBox(height: 10),
                Platform.isAndroid
                    ? Moreappsslider()
                    : const SizedBox(height: 5),
                Padding(
                  padding: const EdgeInsets.only(left: 15, top: 10, bottom: 10),
                  child: Text(
                    bookmark.bookmarkedWallpapers.isEmpty
                        ? "Categories"
                        : "Favourite Wallpapers",
                    style: GoogleFonts.poppins(
                        fontSize: 22,
                        fontWeight: FontWeight.w700,
                        color: const Color.fromARGB(255, 52, 50, 61)),
                  ),
                ),
                bookmark.bookmarkedWallpapers.isEmpty
                    ? SizedBox(
                        height: 150,
                        child: GridView.builder(
                            itemCount: api.categories.isEmpty
                                ? 10
                                : api.categories.length,
                            padding: const EdgeInsets.only(left: 15, right: 15),
                            physics: const ScrollPhysics(),
                            scrollDirection: Axis.horizontal,
                            shrinkWrap: true,
                            gridDelegate:
                                const SliverGridDelegateWithFixedCrossAxisCount(
                              crossAxisCount: 2,
                              mainAxisSpacing: 25,
                              crossAxisSpacing: 25,
                              childAspectRatio: 0.4,
                            ),
                            itemBuilder: (context, int index) {
                              if (api.categories.isEmpty) {
                                return const WallpaperLoading();
                              }

                              return ScaleTap(
                                onTap: () {
                                  Navigator.push(
                                      context,
                                      MaterialPageRoute(
                                          builder: (context) =>
                                              ShowCategoryWallpapers(
                                                categoryID: api
                                                    .categories[index]
                                                    .categoryId,
                                                categoryName: api
                                                    .categories[index]
                                                    .categoryName,
                                              )));
                                },
                                child: Container(
                                  decoration: BoxDecoration(
                                    boxShadow: [
                                      BoxShadow(
                                        color:
                                            Colors.black.withOpacity(0.15),
                                        spreadRadius: 2,
                                        blurRadius: 10,
                                        offset: const Offset(0, 5),
                                      ),
                                      BoxShadow(
                                        color:
                                            Colors.white.withOpacity(0.05),
                                        spreadRadius: -2,
                                        blurRadius: 5,
                                        offset: const Offset(0, -1),
                                      ),
                                    ],
                                  ),
                                  child: ClipRRect(
                                    borderRadius: const BorderRadius.all(
                                        Radius.circular(15)),
                                    child: Stack(
                                      fit: StackFit.expand,
                                      children: <Widget>[
                                        ClipRRect(
                                          borderRadius:
                                              BorderRadius.circular(15),
                                          child: CachedNetworkImage(
                                            imageUrl:
                                                '${api.categoryUrl}${api.categories[index].categoryImage}',
                                            fit: BoxFit.cover,
                                            placeholder: (context, url) =>
                                                const WallpaperLoading(),
                                            errorWidget:
                                                (context, url, err) =>
                                                    const Center(
                                              child: Icon(Icons.error),
                                            ),
                                          ),
                                        ),
                                        Container(
                                          decoration: BoxDecoration(
                                            gradient: LinearGradient(
                                              begin: Alignment.topCenter,
                                              end: Alignment.bottomCenter,
                                              colors: [
                                                Colors.transparent,
                                                Colors.black
                                                    .withOpacity(0.7),
                                              ],
                                            ),
                                            borderRadius:
                                                BorderRadius.circular(15),
                                          ),
                                        ),
                                        Padding(
                                          padding: const EdgeInsets.only(
                                              bottom: 10, left: 5),
                                          child: Align(
                                            alignment: Alignment.bottomLeft,
                                            child: Text(
                                              api.categories[index]
                                                  .categoryName,
                                              style: GoogleFonts.poppins(
                                                fontWeight: FontWeight.w600,
                                                color: Colors.white,
                                                fontSize: 16,
                                              ),
                                            ),
                                          ),
                                        ),
                                      ],
                                    ),
                                  ),
                                ),
                              );
                            }),
                      )
                    : SizedBox(
                        height: 150,
                        child: SingleChildScrollView(
                          scrollDirection: Axis.horizontal,
                          child: GridView.builder(
                            padding: const EdgeInsets.only(left: 15, right: 15),
                            itemCount: bookmark.bookmarkedWallpapers.length,
                            shrinkWrap: true,
                            scrollDirection: Axis.horizontal,
                            physics: const NeverScrollableScrollPhysics(),
                            gridDelegate:
                                const SliverGridDelegateWithFixedCrossAxisCount(
                              crossAxisCount: 1,
                              childAspectRatio: 0.8,
                              crossAxisSpacing: 15,
                              mainAxisSpacing: 15,
                            ),
                            itemBuilder: (context, index) {
                              var wallpaper =
                                  bookmark.bookmarkedWallpapers[index];

                              return GestureDetector(
                                onTap: () {
                                  Navigator.push(
                                    context,
                                    MaterialPageRoute(
                                      builder: (context) => ShowWallpaper(
                                        wallpaperId: wallpaper.imageId,
                                        wallpaper:
                                            bookmark.bookmarkedWallpapers,
                                        index: index,
                                        isBookmarkExit: true,
                                      ),
                                    ),
                                  );
                                },
                                child: Container(
                                  decoration: BoxDecoration(
                                    borderRadius: BorderRadius.circular(15),
                                    boxShadow: [
                                      BoxShadow(
                                        color: const Color.fromARGB(
                                                255, 134, 134, 134)
                                            .withOpacity(0.5),
                                        spreadRadius: 1,
                                        blurRadius: 7,
                                        offset: const Offset(0, 3),
                                      ),
                                    ],
                                  ),
                                  child: Stack(
                                    fit: StackFit.expand,
                                    children: [
                                      ClipRRect(
                                        borderRadius:
                                            BorderRadius.circular(15),
                                        child: CachedNetworkImage(
                                          imageUrl:
                                              "${api.uploadUrl}${wallpaper.imageThumb}",
                                          fit: BoxFit.cover,
                                          fadeOutDuration: const Duration(
                                              milliseconds: 500),
                                          fadeInDuration: const Duration(
                                              milliseconds: 500),
                                          errorWidget:
                                              (context, url, error) =>
                                                  const Icon(Icons.error),
                                        ),
                                      ),
                                    ],
                                  ),
                                ),
                              );
                            },
                          ),
                        ),
                      ),
                Padding(
                  padding: const EdgeInsets.only(
                      left: 15, top: 15, bottom: 10, right: 15),
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Text(
                        "Recently Updated",
                        style: GoogleFonts.poppins(
                            fontSize: 22,
                            fontWeight: FontWeight.w700,
                            color: const Color(0xff1B1926)),
                      ),
                      IconButton(
                        icon: const Icon(
                          Icons.filter_alt_outlined,
                          size: 28,
                        ),
                        onPressed: () {
                          _showRadioBottomSheet(context);
                        },
                      )
                    ],
                  ),
                ),
                GridView.builder(
                  padding: const EdgeInsets.only(left: 15, right: 15),
                  physics: const NeverScrollableScrollPhysics(),
                  shrinkWrap: true,
                  itemCount: api.recentisLoading.value && api.recent.isEmpty
                      ? 8
                      : api.recent.length + (api.recent.length ~/ 15),
                  gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
                    crossAxisCount: c.isThreeColumn.value ? 3 : 2,
                    childAspectRatio: 0.6,
                    crossAxisSpacing: 15,
                    mainAxisSpacing: 15,
                  ),
                  itemBuilder: (context, int index) {
                    if ((index + 1) % 16 == 0) {
                      return SizedBox(child: NativeHireMeCard());
                    }

                    final adjustedIndex = index - (index ~/ 16);

                    if (api.recentisLoading.value && api.recent.isEmpty) {
                      return const WallpaperLoading();
                    }

                    final wallpaper = api.recent[adjustedIndex];

                    return FutureBuilder<bool>(
                      future: UnlockManager.isUnlocked(
                          wallpaper.imageId.toString()),
                      builder: (context, snapshot) {
                        final isLocked = wallpaper.rewarded == 1 &&
                            !(snapshot.data ?? false);

                        return StaggeredFadeIn(
                          index: adjustedIndex,
                          child: ScaleTap(
                            onTap: () {
                              if (isLocked) {
                                showLockedDialog(
                                    context, wallpaper, adjustedIndex);
                                return;
                              }

                              Navigator.push(
                                context,
                                MaterialPageRoute(
                                  builder: (context) => ShowWallpaper(
                                    wallpaperId: wallpaper.imageId,
                                    wallpaper: api.recent,
                                    index: adjustedIndex,
                                    isBookmarkExit: false,
                                    fetchMore: api.fetch_New_Wallpapers,
                                    pageValue: api.recentPage,
                                    incrementPageCount: loadmore,
                                  ),
                                ),
                              );
                            },
                            child: Container(
                              decoration: BoxDecoration(
                                borderRadius: BorderRadius.circular(15),
                                boxShadow: [
                                  BoxShadow(
                                    color: const Color.fromARGB(
                                            255, 134, 134, 134)
                                        .withOpacity(0.5),
                                    spreadRadius: 1,
                                    blurRadius: 7,
                                    offset: const Offset(0, 3),
                                  ),
                                ],
                              ),
                              child: Stack(
                                fit: StackFit.expand,
                                children: [
                                  ClipRRect(
                                    borderRadius: BorderRadius.circular(15),
                                    child: Hero(
                                      tag: wallpaper.imageId,
                                      child: CachedNetworkImage(
                                        imageUrl:
                                            "${api.thumbsUrl}${wallpaper.imageThumb}",
                                        fit: BoxFit.cover,
                                        placeholder: (context, url) =>
                                            const WallpaperLoading(),
                                        errorWidget: (context, url, error) =>
                                            const Icon(Icons.error),
                                      ),
                                    ),
                                  ),
                                  if (isLocked)
                                    Align(
                                      alignment: Alignment.topRight,
                                      child: Padding(
                                        padding: const EdgeInsets.all(8.0),
                                        child: Container(
                                          decoration: BoxDecoration(
                                              borderRadius:
                                                  BorderRadius.circular(50),
                                              color: Colors.black
                                                  .withOpacity(0.7)),
                                          child: const Padding(
                                            padding: EdgeInsets.all(8.0),
                                            child: Icon(Icons.lock,
                                                color: Colors.white, size: 28),
                                          ),
                                        ),
                                      ),
                                    ),
                                  Visibility(
                                    visible: Config.Show_Wallpaper_Name,
                                    child: Align(
                                      alignment: Alignment.bottomCenter,
                                      child: Container(
                                        height: 70,
                                        decoration: BoxDecoration(
                                          borderRadius: const BorderRadius.only(
                                            bottomLeft: Radius.circular(15),
                                            bottomRight: Radius.circular(15),
                                          ),
                                          gradient: LinearGradient(
                                            begin: Alignment.topCenter,
                                            end: Alignment.bottomCenter,
                                            colors: [
                                              Colors.transparent,
                                              Colors.black.withOpacity(0.6),
                                            ],
                                          ),
                                        ),
                                      ),
                                    ),
                                  ),
                                  Visibility(
                                    visible: Config.Show_Wallpaper_Name,
                                    child: Align(
                                      alignment: Alignment.bottomLeft,
                                      child: Container(
                                        padding: const EdgeInsets.only(
                                            left: 10, bottom: 10),
                                        child: Text(
                                          wallpaper.imageName ?? '',
                                          overflow: TextOverflow.ellipsis,
                                          maxLines: 2,
                                          style: GoogleFonts.poppins(
                                            color: Colors.white,
                                            fontSize: 16,
                                            fontWeight: FontWeight.w600,
                                          ),
                                        ),
                                      ),
                                    ),
                                  ),
                                ],
                              ),
                            ),
                          ),
                        );
                      },
                    );
                  },
                ),
                AnimatedOpacity(
                  opacity: api.recenthasMore ? 1.0 : 0.0,
                  duration: const Duration(milliseconds: 300),
                  child: Padding(
                    padding: const EdgeInsets.only(top: 15, bottom: 70),
                    child: Center(
                      child: CircularProgressIndicator(
                        strokeWidth: 5,
                        color: Color(Styles().MainAccent),
                      ),
                    ),
                  ),
                ),
              ],
            ),
          ),
        ),
      );
    });
  }

  void showLockedDialog(BuildContext context, Wallpaper wallpaper, int index) {
    showDialog(
      context: context,
      barrierDismissible: true,
      barrierColor: Colors.black.withOpacity(0.6),
      builder: (BuildContext context) {
        return Dialog(
          backgroundColor: Colors.transparent,
          insetPadding:
              const EdgeInsets.symmetric(horizontal: 20, vertical: 24),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              ClipRRect(
                borderRadius: BorderRadius.circular(20),
                child: ConstrainedBox(
                  constraints: const BoxConstraints(maxHeight: 350),
                  child: CachedNetworkImage(
                    imageUrl: "${api.thumbsUrl}${wallpaper.imageThumb}",
                    fit: BoxFit.cover,
                  ),
                ),
              ),
              const SizedBox(height: 18),
              ElevatedButton(
                style: ElevatedButton.styleFrom(
                  padding:
                      const EdgeInsets.symmetric(horizontal: 30, vertical: 14),
                  shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(30),
                  ),
                  elevation: 6,
                  backgroundColor: const Color(0xFF00C853),
                  foregroundColor: Colors.white,
                ).copyWith(
                  backgroundColor: WidgetStateProperty.resolveWith<Color>(
                    (states) {
                      if (states.contains(WidgetState.pressed)) {
                        return const Color(0xFF00E676);
                      }
                      return const Color(0xFF00C853);
                    },
                  ),
                ),
                onPressed: () async {
                  bool rewarded = await RewardedAdPage.showRewardedAd(context);

                  if (rewarded) {
                    UnlockManager.setUnlocked(wallpaper.imageId.toString());
                    Navigator.pop(context);
                    Navigator.push(
                      context,
                      MaterialPageRoute(
                        builder: (context) => ShowWallpaper(
                          wallpaperId: wallpaper.imageId,
                          wallpaper: api.recent,
                          index: index,
                          isBookmarkExit: false,
                          fetchMore: api.fetch_New_Wallpapers,
                          pageValue: api.recentPage,
                          incrementPageCount: loadmore,
                        ),
                      ),
                    );
                    setState(() {});
                  } else {
                    ScaffoldMessenger.of(context).showSnackBar(
                      const SnackBar(
                        content: Text("Please wait, Ad is loading..."),
                        duration: Duration(seconds: 2),
                      ),
                    );
                  }
                },
                child: const Text(
                  "📹 Watch Ad To Unlock This Wallpaper",
                  style: TextStyle(
                    fontSize: 16,
                    fontWeight: FontWeight.bold,
                    letterSpacing: 0.5,
                  ),
                ),
              ),
              const SizedBox(height: 8),
            ],
          ),
        );
      },
    );
  }

  void _showRadioBottomSheet(BuildContext context) {
    showModalBottomSheet(
      context: context,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(25.0)),
      ),
      backgroundColor: const Color(0xFFF0F4F8),
      builder: (BuildContext context) {
        return Container(
          padding: const EdgeInsets.all(20),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Text(
                'Choose an Option',
                style: Theme.of(context).textTheme.headlineSmall?.copyWith(
                      fontWeight: FontWeight.bold,
                    ),
              ),
              const SizedBox(height: 10),
              Divider(thickness: 1.5, color: Colors.grey[300]),
              RadioListTile<int>(
                title: Text("Recent", style: GoogleFonts.poppins()),
                activeColor: Color(Styles().MainAccent),
                tileColor: Colors.white,
                contentPadding: const EdgeInsets.symmetric(vertical: 8),
                enableFeedback: true,
                shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(20)),
                value: 1,
                groupValue: c.selectedOption,
                onChanged: (value) {
                  setState(() {
                    c.selectedOption = value!;
                    api.recentorder.value = "recent";
                    api.recent.clear();
                    api.recenthasMore = true;
                    api.recentPage.value = 1;
                    api.fetch_New_Wallpapers(api.recentorder);
                  });
                  Navigator.pop(context);
                },
              ),
              const SizedBox(height: 10),
              RadioListTile<int>(
                title: Text("Popular", style: GoogleFonts.poppins()),
                activeColor: Color(Styles().MainAccent),
                tileColor: Colors.white,
                contentPadding: const EdgeInsets.symmetric(vertical: 8),
                enableFeedback: true,
                shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(20)),
                value: 2,
                groupValue: c.selectedOption,
                onChanged: (value) {
                  setState(() {
                    c.selectedOption = value!;
                    api.recentorder.value = "popular";
                    api.recent.clear();
                    api.recenthasMore = true;
                    api.recentPage.value = 1;
                    api.fetch_New_Wallpapers(api.recentorder);
                  });
                  Navigator.pop(context);
                },
              ),
              const SizedBox(height: 10),
              RadioListTile<int>(
                title: Text("Featured", style: GoogleFonts.poppins()),
                activeColor: Color(Styles().MainAccent),
                tileColor: Colors.white,
                contentPadding: const EdgeInsets.symmetric(vertical: 8),
                enableFeedback: true,
                shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(20)),
                value: 3,
                groupValue: c.selectedOption,
                onChanged: (value) {
                  setState(() {
                    c.selectedOption = value!;
                    api.recentorder.value = "featured";
                    api.recent.clear();
                    api.recenthasMore = true;
                    api.recentPage.value = 1;
                    api.fetch_New_Wallpapers(api.recentorder);
                  });
                  Navigator.pop(context);
                },
              ),
              const SizedBox(height: 10),
              RadioListTile<int>(
                title: Text("Random", style: GoogleFonts.poppins()),
                activeColor: Color(Styles().MainAccent),
                tileColor: Colors.white,
                contentPadding: const EdgeInsets.symmetric(vertical: 8),
                enableFeedback: true,
                shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(20)),
                value: 4,
                groupValue: c.selectedOption,
                onChanged: (value) {
                  setState(() {
                    c.selectedOption = value!;
                    api.recentorder.value = "random";
                    api.recent.clear();
                    api.recenthasMore = true;
                    api.recentPage.value = 1;
                    api.fetch_New_Wallpapers(api.recentorder);
                  });
                  Navigator.pop(context);
                },
              ),
            ],
          ),
        );
      },
    );
  }

  Future<void> _refreshData() async {
    await Future.delayed(const Duration(seconds: 2));
    setState(() {
      api.recent.clear();
      api.recenthasMore = true;
      api.recentPage.value = 1;
      api.fetch_New_Wallpapers(api.recentorder);
    });
  }
}
