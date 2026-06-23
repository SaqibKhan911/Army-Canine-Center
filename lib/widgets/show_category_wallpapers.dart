import 'package:cached_network_image/cached_network_image.dart';
import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:google_fonts/google_fonts.dart' hide Config;
import 'package:wallpapers/Models/unlock_wallpaper.dart';
import 'package:wallpapers/Models/wallpapers.dart';
import 'package:wallpapers/Styles/Loadings.dart';
import 'package:wallpapers/Styles/Strings.dart';
import 'package:wallpapers/Styles/styles.dart';
import 'package:wallpapers/Styles/toast.dart';
import 'package:wallpapers/config.dart';
import 'package:wallpapers/widgets/animated_cards.dart';
import 'package:wallpapers/widgets/show_wallpaper.dart';

class ShowCategoryWallpapers extends StatefulWidget {
  final String categoryID;
  final String categoryName;

  const ShowCategoryWallpapers({
    super.key,
    required this.categoryID,
    required this.categoryName,
  });

  @override
  State<ShowCategoryWallpapers> createState() => _ShowCategoryWallpapersState();
}

class _ShowCategoryWallpapersState extends State<ShowCategoryWallpapers> {
  void loadmore() {
    api.incrementPageCount(() {
      api.fetch_Category_Wallpapers(widget.categoryID);
    }, api.categoryPage);
  }

  @override
  void initState() {
    super.initState();
    api.categoryWallpapers.clear();
    api.categoryPage.value = 1;
    api.categoryhasMore = true;
    api.fetch_Category_Wallpapers(widget.categoryID);
  }

  Future<void> _refreshData() async {
    api.categoryWallpapers.clear();
    api.categoryPage.value = 1;
    api.categoryhasMore = true;
    await api.fetch_Category_Wallpapers(widget.categoryID);
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFF5F5F5),
      appBar: AppBar(
        backgroundColor: Colors.white,
        elevation: 0,
        centerTitle: true,
        title: Text(
          widget.categoryName,
          style: GoogleFonts.poppins(
            fontSize: 18,
            fontWeight: FontWeight.w700,
            color: const Color(0xff1B1926),
          ),
        ),
        leading: IconButton(
          icon: const Icon(Icons.arrow_back_ios_new_rounded,
              color: Color(0xff1B1926)),
          onPressed: () => Navigator.pop(context),
        ),
      ),
      body: Obx(() {
        return NotificationListener<ScrollNotification>(
          onNotification: (ScrollNotification scrollInfo) {
            if (!api.categoryisLoading.value &&
                api.categoryhasMore &&
                scrollInfo.metrics.pixels ==
                    scrollInfo.metrics.maxScrollExtent &&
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
            child: GridView.builder(
              padding: const EdgeInsets.all(15),
              physics: const AlwaysScrollableScrollPhysics(),
              itemCount: api.categoryisLoading.value &&
                      api.categoryWallpapers.isEmpty
                  ? 8
                  : api.categoryWallpapers.length,
              gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
                crossAxisCount: c.isThreeColumn.value ? 3 : 2,
                childAspectRatio: 0.6,
                crossAxisSpacing: 15,
                mainAxisSpacing: 15,
              ),
              itemBuilder: (context, int index) {
                if (api.categoryisLoading.value &&
                    api.categoryWallpapers.isEmpty) {
                  return const WallpaperLoading();
                }

                final wallpaper = api.categoryWallpapers[index];

                return FutureBuilder<bool>(
                  future:
                      UnlockManager.isUnlocked(wallpaper.imageId.toString()),
                  builder: (context, snapshot) {
                    final isLocked = wallpaper.rewarded == 1 &&
                        !(snapshot.data ?? false);

                    return StaggeredFadeIn(
                      index: index,
                      child: ScaleTap(
                        onTap: () {
                          if (isLocked) {
                            _showLockedDialog(context, wallpaper);
                            return;
                          }

                          Navigator.push(
                            context,
                            MaterialPageRoute(
                              builder: (context) => ShowWallpaper(
                                wallpaperId: wallpaper.imageId,
                                wallpaper: api.categoryWallpapers,
                                index: index,
                                isBookmarkExit: false,
                                fetchMore: api.fetch_Category_Wallpapers,
                                pageValue: api.categoryPage,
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
                                color: const Color.fromARGB(255, 134, 134, 134)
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
                                        color: Colors.black.withOpacity(0.7),
                                      ),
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
                                        fontSize: 14,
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
          ),
        );
      }),
    );
  }

  void _showLockedDialog(BuildContext context, Wallpaper wallpaper) {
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
                ),
                onPressed: () async {
                  Navigator.pop(context);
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
}
